import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pathlib import Path
from dotenv import load_dotenv

env_path = Path(__file__).parent / ".env"
load_dotenv(dotenv_path=env_path)

# Safely import Google Gemini SDK
try:
    import google.generativeai as genai  # type: ignore
    GENAI_IMPORT_ERROR = None
except Exception as _e:  # pragma: no cover
    genai = None
    GENAI_IMPORT_ERROR = str(_e)

# Load environment variables
# Adjust path if your .env is in a subfolder like ai_service/.env
load_dotenv(dotenv_path="ai_service/.env")

API_KEY = os.getenv("GOOGLE_API_KEY")
DEFAULT_MODEL = os.getenv("GEMINI_MODEL", "models/gemini-1.5-pro")

app = FastAPI()

# Allow frontend apps to call this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatPayload(BaseModel):
    message: str
    history: list | None = None


@app.on_event("startup")
async def setup_model():
    """Configure Gemini SDK and list available models at startup."""
    if API_KEY and genai:
        genai.configure(api_key=API_KEY)
        try:
            models = list(genai.list_models())
            print("[AI Service] Available models:")
            for m in models[:10]:
                methods = getattr(m, "supported_generation_methods", []) or getattr(
                    m, "generation_methods", []
                )
                print(f" - {getattr(m, 'name', str(m))} methods={methods}")
        except Exception as e:
            print(f"[AI Service] Could not list models: {e}")


@app.post("/chat")
async def chat(payload: ChatPayload):
    """Handle chat requests to Gemini."""
    if GENAI_IMPORT_ERROR:
        return {
            "reply": f"AI SDK import error: {GENAI_IMPORT_ERROR}. Try: pip install -r requirements.txt"
        }

    if not API_KEY:
        return {"reply": "Missing API key. Please set GOOGLE_API_KEY in .env"}

    try:
        genai.configure(api_key=API_KEY)
        model_name = DEFAULT_MODEL

        # Try main model first
        try:
            model = genai.GenerativeModel(model_name)
            resp = model.generate_content(payload.message)
        except Exception as inner:
            # Auto fallback: choose first valid model supporting generateContent
            try:
                available = [
                    m.name
                    for m in genai.list_models()
                    if "generateContent"
                    in getattr(m, "supported_generation_methods", [])
                ]
                if not available:
                    raise ValueError("No models supporting generateContent found.")
                model_name = available[0]
                model = genai.GenerativeModel(model_name)
                resp = model.generate_content(payload.message)
            except Exception:
                raise inner

        text = resp.text if hasattr(resp, "text") else str(resp)
        return {"reply": text + f"\n\n(model: {model_name})"}

    except Exception as e:
        return {
            "reply": f"AI Service Error: {str(e)}. Check API key or model configuration."
        }


@app.get("/")
async def root():
    return {"status": "ok"}


@app.post("/ai/chat")
async def chat_ai(payload: ChatPayload):
    """Proxy for frontend endpoint /ai/chat."""
    return await chat(payload)


@app.get("/ai/models")
async def list_models():
    """List available Gemini models."""
    if not (API_KEY and genai):
        return {"models": [], "note": "Missing API key or SDK not installed"}

    try:
        models = list(genai.list_models())
        out = []
        for m in models:
            out.append(
                {
                    "name": getattr(m, "name", ""),
                    "methods": getattr(m, "supported_generation_methods", [])
                    or getattr(m, "generation_methods", []),
                }
            )
        return {"models": out}
    except Exception as e:
        return {"models": [], "error": str(e)}


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
