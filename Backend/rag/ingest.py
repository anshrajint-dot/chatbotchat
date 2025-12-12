from rag.loader import load_docs
from rag.embedder import get_embedding
from rag.vectorstore import VectorStore
import argparse

def ingest(folder):
    docs = load_docs(folder)
    if not docs:
        print("No docs found.")
        return

    emb = get_embedding("test")
    dim = len(emb)

    store = VectorStore(dim=dim)
    vectors = []
    metas = []

    for d in docs:
        vectors.append(get_embedding(d["text"]))
        metas.append({
            "text": d["text"],
            "source": d["source"],
        })

    store.add(vectors, metas)
    store.save()
    print("Index built.")

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--docs", required=True)
    args = parser.parse_args()

    ingest(args.docs)
