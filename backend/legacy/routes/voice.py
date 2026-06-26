from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from fastapi.responses import Response
from sqlalchemy.orm import Session
from database.database import get_db
from infrastructure.auth import get_current_user
from services.voice_pipeline import transcribe_audio, synthesize_speech
import os

router = APIRouter()

# Path to the cloned voice sample
MY_VOICE_SAMPLE_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data", "my_voice.wav")

@router.post("/speech-to-text")
async def speech_to_text(
    audio: UploadFile = File(...)
):
    try:
        content = await audio.read()
        text = await transcribe_audio(content)
        return {"text": text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/text-to-speech")
async def text_to_speech(
    text: str = Form(...)
):
    try:
        audio_bytes = await synthesize_speech(text, speaker_wav_path=MY_VOICE_SAMPLE_PATH)
        return Response(content=audio_bytes, media_type="audio/wav")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

