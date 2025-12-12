from pypdf import PdfReader
import os

def load_pdf(path):
    text = []
    reader = PdfReader(path)
    for p in reader.pages:
        txt = p.extract_text()
        if txt:
            text.append(txt)
    return "\n".join(text)

def load_txt(path):
    return open(path, "r", encoding="utf-8").read()

def load_docs(folder):
    docs = []
    for root, _, files in os.walk(folder):
        for f in files:
            p = os.path.join(root, f)
            if f.endswith(".pdf"):
                txt = load_pdf(p)
            elif f.endswith(".txt"):
                txt = load_txt(p)
            else:
                continue

            # split into chunks
            chunks = split_chunks(txt)
            for i, c in enumerate(chunks):
                docs.append({
                    "id": f"{f}_chunk_{i}",
                    "text": c,
                    "source": p
                })
    return docs

def split_chunks(text, size=800, overlap=100):
    words = text.split()
    result = []
    i = 0
    while i < len(words):
        chunk = words[i:i + size]
        result.append(" ".join(chunk))
        i += size - overlap
    return result
