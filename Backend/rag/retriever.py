from .embedder import get_embedding
from .vectorstore import VectorStore

store = VectorStore(dim=768)   # embedding-001 → 768 dims
store.load()

def retrieve(query, top_k=4):
    emb = get_embedding(query)
    return store.search(emb, k=top_k)
