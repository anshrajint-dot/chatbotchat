from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from rag.rag_pipeline import rag_answer

app = FastAPI(title="RAG Chatbot API", description="RAG-powered Q&A API", version="1.0")

# Enable CORS for all origins (use carefully in production)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # you can restrict this to your frontend URL
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic model for incoming questions
class Question(BaseModel):
    question: str

# Home route
@app.get("/")
def home():
    return {"message": "RAG Chatbot API is running. Use /ask endpoint to query."}

# Ask route
@app.post("/ask")
def ask(q: Question):
    try:
        answer = rag_answer(q.question)
        return {"question": q.question, "answer": answer}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
