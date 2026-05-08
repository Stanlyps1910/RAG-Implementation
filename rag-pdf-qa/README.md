# RAG PDF Q&A

Upload a PDF, ask questions in plain English, get answers based *only* on the document content — no hallucinations.

## How it works

1. **PDF parsing** — text is extracted using PyPDF2
2. **Chunking** — text is split into overlapping segments at sentence boundaries
3. **Embeddings** — each chunk is converted to a vector using `all-MiniLM-L6-v2` and stored in ChromaDB
4. **Retrieval** — when you ask a question, the 5 most relevant chunks are retrieved by semantic similarity
5. **Generation** — Ollama (local) runs Llama 3.2 1B to answer using only the retrieved context

## Tech stack

| Layer | Tech |
|-------|------|
| Backend | Python + FastAPI + Uvicorn |
| Vector DB | ChromaDB (persistent, local) |
| Embeddings | Sentence Transformers (`all-MiniLM-L6-v2`) |
| LLM | Ollama + Llama 3.2 1B (runs locally) |
| Frontend | React 18 + Vite |
| HTTP | Axios |

## Prerequisites

- Python 3.11+
- Node.js 18+
- [Ollama](https://ollama.com) installed
- Llama 3.2 1B model pulled: `ollama pull llama3.2:1b`

## Run the backend

```powershell
cd rag-pdf-qa\backend
venv\Scripts\Activate.ps1
uvicorn app.main:app --reload
```

The backend starts at `http://localhost:8000`.

## Run the frontend

Open a **second** terminal:

```powershell
cd rag-pdf-qa\frontend
npm run dev
```

The frontend starts at `http://localhost:5173`. Open it in your browser.

> The Vite dev server proxies `/api` requests to the backend automatically.

## API endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/upload-pdf` | Upload a PDF file (max 20MB) |
| POST | `/api/ask-question` | Ask a question about the uploaded PDF |
| GET | `/` | Health check |
