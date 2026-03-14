# Cortex AI (MindTrace)

MindTrace is an AI Personal Knowledge Brain designed with a modern, ambient GenZ front-end. It allows users to upload documents (PDFs), parse them into vectors via a Python Fast API backend using HuggingFace and Chroma DB, and interactively query their knowledge base utilizing state-of-the-art LLMs.

### Features
- 🌟 Ambient Glowing UI with Glassmorphic Elements
- 🚀 Lightning Fast Frontend built with React & Vite
- 🧠 Document Ingestion (PDFs)
- 💬 Chat Interface using `llama-3.1-8b-instant` via Groq
- 🔍 Semantic Search Retrieval (RAG) Architecture built on FastAPI

## Tech Stack
**Frontend:** React, Vite, CSS Modules (Lucide Icons)
**Backend:** Python, FastAPI, Langchain, ChromaDB, HuggingFace Sentence Transformers

---

### How to Run Locally

1. **Clone the Repo**
   ```bash
   git clone https://github.com/your-username/CortexAI.git
   cd CortexAI
   ```

2. **Frontend Setup**
   ```bash
   npm install
   npm run dev
   ```
   *Frontend starts on `http://localhost:5173`*

3. **Backend Setup**
   Open a new terminal session in the project root:
   ```bash
   cd backend
   python -m pip install -r requirements.txt
   ```

   **Environment Variables**:
   Create a `.env` file in the root `CortexAI` directory to use the real AI:
   ```
   GROQ_API_KEY="your_actual_key_here"
   ```
   
   **Run the Server**:
   ```bash
   # From the root directory:
   python backend/main.py
   ```
   *Backend starts on `http://localhost:8000`*
