import faiss
import numpy as np
import pickle
import os

class VectorStore:
    def __init__(self, dim, path="index.faiss", meta_path="meta.pkl"):
        self.dim = dim
        self.index = faiss.IndexFlatL2(dim)
        self.vectors = []
        self.meta = []
        self.path = path
        self.meta_path = meta_path

    def add(self, vecs, metas):
        self.index.add(np.array(vecs).astype("float32"))
        self.meta.extend(metas)

    def save(self):
        faiss.write_index(self.index, self.path)
        pickle.dump(self.meta, open(self.meta_path, "wb"))

    def load(self):
        if os.path.exists(self.path):
            self.index = faiss.read_index(self.path)
        if os.path.exists(self.meta_path):
            self.meta = pickle.load(open(self.meta_path, "rb"))

    def search(self, query_vec, k=5):
        D, I = self.index.search(np.array([query_vec]).astype("float32"), k)
        results = []
        for idx in I[0]:
            if idx < len(self.meta):
                results.append(self.meta[idx])
        return results
