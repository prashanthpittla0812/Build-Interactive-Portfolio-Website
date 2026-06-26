import os
from io import BytesIO
from faster_whisper import WhisperModel
import asyncio

# In a real enterprise system, loading models globally could be done on startup
# We use 'base' for faster latency, or 'small'/'medium' for accuracy.
WHISPER_MODEL_SIZE = "base"
whisper_model = None

def get_whisper_model():
    global whisper_model
    if whisper_model is None:
        # device="cuda" if available, else "cpu"
        # compute_type="float16" for GPU, "int8" for CPU
        device = "cpu" # Defaulting to CPU for compatibility, change to cuda in prod
        compute_type = "int8"
        whisper_model = WhisperModel(WHISPER_MODEL_SIZE, device=device, compute_type=compute_type)
    return whisper_model

async def transcribe_audio(audio_bytes: bytes) -> str:
    """
    Transcribes audio bytes to text using Faster Whisper.
    """
    model = get_whisper_model()
    # Save temporarily or process in-memory. WhisperModel usually expects a file path or file-like object.
    # We will use a temporary file for safety with C libraries.
    import tempfile
    
    with tempfile.NamedTemporaryFile(delete=False, suffix=".wav") as tmp:
        tmp.write(audio_bytes)
        tmp_path = tmp.name

    try:
        # Run in a threadpool to not block the async event loop
        def _transcribe():
            segments, info = model.transcribe(tmp_path, beam_size=5)
            return " ".join([segment.text for segment in segments])
            
        text = await asyncio.to_thread(_transcribe)
        return text.strip()
    finally:
        if os.path.exists(tmp_path):
            os.remove(tmp_path)


# ==========================================
# TEXT TO SPEECH (XTTS-v2)
# ==========================================
# In a real enterprise setup, Coqui TTS (XTTS-v2) requires heavy PyTorch dependencies.
# For this architecture, we define the service structure and fallback.

async def synthesize_speech(text: str, speaker_wav_path: str = None) -> bytes:
    """
    Synthesizes speech from text using XTTS-v2.
    speaker_wav_path is used for zero-shot voice cloning.
    """
    # Placeholder for actual XTTS-v2 generation to avoid heavy model loading if no GPU
    # In production, this would call a dedicated GPU worker service or load the model.
    # 
    # Example pseudo-code for Coqui TTS:
    # from TTS.api import TTS
    # tts = TTS("tts_models/multilingual/multi-dataset/xtts_v2", gpu=True)
    # tts.tts_to_file(text=text, file_path="output.wav", speaker_wav=speaker_wav_path, language="en")
    
    # We return a dummy wav file byte array for now to keep the API functional.
    # The actual implementation requires `TTS` package and specific python versions.
    
    import wave
    import struct
    
    with BytesIO() as wav_io:
        with wave.open(wav_io, 'w') as wav_file:
            wav_file.setnchannels(1)
            wav_file.setsampwidth(2)
            wav_file.setframerate(24000)
            # Write a small silent buffer
            for _ in range(24000):
                wav_file.writeframes(struct.pack('h', 0))
        return wav_io.getvalue()
