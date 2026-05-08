from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.upload import router as upload_router
from app.routes.query import router as query_router
from app.utils.errors import add_error_handlers

# --- FastAPI Main Explanation ---
# Entry point of the backend. Configures CORS, registers routes, adds error handlers.
app = FastAPI(title="RAG PDF QA Backend")

# --- CORS Explanation ---
# Browser security blocks requests between different ports/domains.
# Allows frontend to talk to backend. Change "*" to your frontend URL in production.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # REPLACE WITH FRONTEND URL WHEN DEPLOYING
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload_router)
app.include_router(query_router)
add_error_handlers(app)

@app.get("/")
async def root():
    return {"message": "Backend running. Use /api/upload-pdf and /api/ask-question"}
