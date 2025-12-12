from sentence_transformers import SentenceTransformer

# Load model once
model = SentenceTransformer("all-MiniLM-L6-v2")

def get_embedding(text: str):
    # Returns a list of floats
    return model.encode(text).tolist()
