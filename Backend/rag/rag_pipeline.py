import google.generativeai as genai
import os
from dotenv import load_dotenv
from .retriever import retrieve

load_dotenv()
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

CHAT_MODEL = os.getenv("GEMINI_CHAT_MODEL", "gemini-1.5-flash")

def rag_answer(question):
    contexts = retrieve(question)

    if not contexts:
        return "No documents found. Run ingest.py first."

    context_text = ""
    for c in contexts:
        context_text += f"[Source: {c['source']}]\n{c['text']}\n\n"

    prompt = f"""
Use the context below to answer the question.
Do NOT hallucinate.

Context:
{context_text}

Question:
{question}

Answer:
"""

    model = genai.GenerativeModel(CHAT_MODEL)
    response = model.generate_content(prompt)

    return response.text
