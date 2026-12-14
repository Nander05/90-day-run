"""Momenten: korte notities, winsten en spraaknotities over gesprekken.

Elke deelnemer ziet alleen de eigen momenten. De beheerder kan ze bekijken en beluisteren, niet wijzigen.
Spraaknotities staan in de database (één document per opname), net als de PDF's.
"""
from datetime import date

from bson import Binary
from fastapi import APIRouter, Depends, HTTPException, Request, Response
from pydantic import BaseModel, Field

from ..db import get_db, iso, utcnow
from ..deps import current_user, require_admin, to_oid

MAX_AUDIO = 8 * 1024 * 1024  # ruim genoeg voor 5 minuten spraak
MAX_MOMENTS_PER_USER = 1000
KINDS = ("voice", "note", "win")

router = APIRouter(prefix="/api")
admin = APIRouter(prefix="/api/admin/participants", dependencies=[Depends(require_admin)])


class MomentIn(BaseModel):
    kind: str = Field(pattern=r"^(voice|note|win)$")
    title: str = Field(default="", max_length=300)
    day: str = Field(pattern=r"^\d{4}-\d{2}-\d{2}$")
    score: int | None = Field(default=None, ge=1, le=10)
    win: bool = False


class MomentPatch(BaseModel):
    title: str | None = Field(default=None, max_length=300)
    day: str | None = Field(default=None, pattern=r"^\d{4}-\d{2}-\d{2}$")
    score: int | None = Field(default=None, ge=0, le=10)  # 0 = score weghalen
    win: bool | None = None


def _check_day(value: str) -> str:
    try:
        return date.fromisoformat(value).isoformat()
    except ValueError:
        raise HTTPException(422, "Dat is geen geldige datum.")


def _out(m) -> dict:
    return {
        "id": str(m["_id"]),
        "kind": m["kind"],
        "title": m.get("title", ""),
        "day": m["day"],
        "score": m.get("score"),
        "win": bool(m.get("win")),
        "has_audio": bool(m.get("has_audio")),
        "seconds": m.get("seconds"),
        "created_at": iso(m.get("created_at")),
    }


def _list(user_id) -> list:
    rows = get_db().moments.find({"user_id": user_id}).sort([("day", -1), ("created_at", -1)])
    return [_out(m) for m in rows]


def _own(mid: str, user: dict):
    m = get_db().moments.find_one({"_id": to_oid(mid), "user_id": user["_id"]})
    if not m:
        raise HTTPException(404, "Dit moment bestaat niet (meer).")
    return m


def _audio_response(m) -> Response:
    a = get_db().moment_audio.find_one({"moment_id": m["_id"]}) if m.get("has_audio") else None
    if not a:
        raise HTTPException(404, "Geen opname gevonden.")
    return Response(bytes(a["data"]), media_type=a.get("mime") or "audio/webm", headers={"Cache-Control": "private, no-store"})


def delete_for_user(user_id) -> None:
    db = get_db()
    db.moment_audio.delete_many({"user_id": user_id})
    db.moments.delete_many({"user_id": user_id})


@router.get("/me/moments")
def list_moments(user: dict = Depends(current_user)):
    return {"moments": _list(user["_id"])}


@router.post("/me/moments", status_code=201)
def create_moment(body: MomentIn, user: dict = Depends(current_user)):
    db = get_db()
    if db.moments.count_documents({"user_id": user["_id"]}) >= MAX_MOMENTS_PER_USER:
        raise HTTPException(413, "Je hebt al heel veel momenten bewaard.")
    doc = {
        "user_id": user["_id"],
        "kind": body.kind,
        "title": body.title.strip(),
        "day": _check_day(body.day),
        "score": body.score,
        "win": body.win or body.kind == "win",
        "has_audio": False,
        "created_at": utcnow(),
    }
    doc["_id"] = db.moments.insert_one(doc).inserted_id
    return {"moment": _out(doc)}


@router.patch("/me/moments/{mid}")
def patch_moment(mid: str, body: MomentPatch, user: dict = Depends(current_user)):
    m = _own(mid, user)
    s, u = {}, {}
    if body.title is not None:
        s["title"] = body.title.strip()
    if body.day is not None:
        s["day"] = _check_day(body.day)
    if body.score is not None:
        if body.score == 0:
            u["score"] = ""
        else:
            s["score"] = body.score
    if body.win is not None:
        s["win"] = body.win
    update = {}
    if s:
        update["$set"] = s
    if u:
        update["$unset"] = u
    if update:
        get_db().moments.update_one({"_id": m["_id"]}, update)
    return {"moment": _out(get_db().moments.find_one({"_id": m["_id"]}))}


@router.delete("/me/moments/{mid}")
def delete_moment(mid: str, user: dict = Depends(current_user)):
    m = _own(mid, user)
    db = get_db()
    db.moment_audio.delete_many({"moment_id": m["_id"]})
    db.moments.delete_one({"_id": m["_id"]})
    return {"ok": True}


@router.put("/me/moments/{mid}/audio")
async def upload_audio(mid: str, request: Request, user: dict = Depends(current_user)):
    m = _own(mid, user)
    mime = (request.headers.get("content-type") or "").split(";")[0].strip().lower()
    if not mime.startswith("audio/"):
        raise HTTPException(415, "Dit is geen geluidsopname.")
    declared = request.headers.get("content-length")
    if declared and declared.isdigit() and int(declared) > MAX_AUDIO:
        raise HTTPException(413, "De opname is te lang.")
    data = await request.body()
    if not data:
        raise HTTPException(422, "De opname is leeg.")
    if len(data) > MAX_AUDIO:
        raise HTTPException(413, "De opname is te lang.")
    sec = request.query_params.get("sec", "")
    seconds = int(sec) if sec.isdigit() and int(sec) < 3600 else None
    db = get_db()
    db.moment_audio.delete_many({"moment_id": m["_id"]})
    db.moment_audio.insert_one(
        {"moment_id": m["_id"], "user_id": user["_id"], "mime": mime, "size": len(data), "data": Binary(data), "created_at": utcnow()}
    )
    db.moments.update_one({"_id": m["_id"]}, {"$set": {"has_audio": True, "seconds": seconds}})
    return {"moment": _out(db.moments.find_one({"_id": m["_id"]}))}


@router.get("/me/moments/{mid}/audio")
def get_audio(mid: str, user: dict = Depends(current_user)):
    return _audio_response(_own(mid, user))


def _member_id(pid: str):
    u = get_db().users.find_one({"_id": to_oid(pid)})
    if not u or u.get("role") != "member":
        raise HTTPException(404, "Deelnemer niet gevonden.")
    return u["_id"]


@admin.get("/{pid}/moments")
def participant_moments(pid: str):
    return {"moments": _list(_member_id(pid))}


@admin.get("/{pid}/moments/{mid}/audio")
def participant_audio(pid: str, mid: str):
    m = get_db().moments.find_one({"_id": to_oid(mid), "user_id": _member_id(pid)})
    if not m:
        raise HTTPException(404, "Dit moment bestaat niet (meer).")
    return _audio_response(m)
