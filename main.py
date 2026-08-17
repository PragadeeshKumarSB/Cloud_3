from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(
    title="TruthLens Fake News Detection API",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class NewsRequest(BaseModel):
    text: str


@app.get("/")
def home():
    return {
        "message": "TruthLens API is running",
        "status": "online"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }


@app.post("/predict")
def predict_news(request: NewsRequest):

    news = request.text.strip()

    if not news:
        return {
            "success": False,
            "message": "News text cannot be empty"
        }

    suspicious_words = [
        "shocking",
        "miracle",
        "secret",
        "100%",
        "guaranteed",
        "breaking",
        "you won't believe",
        "viral",
        "cure",
        "unbelievable",
        "hidden truth"
    ]

    text = news.lower()

    suspicious_count = 0

    for word in suspicious_words:
        if word in text:
            suspicious_count += 1

    if suspicious_count >= 2:
        prediction = "FAKE"
        confidence = min(96, 72 + suspicious_count * 7)
    else:
        prediction = "REAL"
        confidence = 90

    return {
        "success": True,
        "prediction": prediction,
        "confidence": confidence,
        "suspicious_patterns": suspicious_count,
        "message": "News analysis completed successfully."
    }