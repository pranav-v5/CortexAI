import os
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import shutil
import uvicorn
from pydantic import BaseModel
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import StrOutputParser

# Using Groq if key exists, else a mock LLM for testing
GROQ_API_KEY = os.environ.get("GROQ_API_KEY", "")
using_mock = False
try:
    if not GROQ_API_KEY:
        using_mock = True
    else:
        from langchain_groq import ChatGroq
        llm = ChatGroq(model="llama-3.1-8b-instant", temperature=0.3, groq_api_key=GROQ_API_KEY)
except:
    using_mock = True

app = FastAPI(title="MindTrace RAG API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "uploaded_docs"
os.makedirs(UPLOAD_DIR, exist_ok=True)
DB_DIR = "chroma_db"

embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
vectorstore = Chroma(persist_directory=DB_DIR, embedding_function=embeddings)

@app.post("/api/upload")
async def upload_document(file: UploadFile = File(...)):
    try:
        file_path = os.path.join(UPLOAD_DIR, file.filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        # Load and split
        loader = PyPDFLoader(file_path)
        docs = loader.load()
        
        text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
        splits = text_splitter.split_documents(docs)
        
        # Add to vectorstore
        vectorstore.add_documents(documents=splits)
        
        return {"status": "success", "message": f"Successfully ingested {file.filename}", "chunks": len(splits)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class ChatRequest:
    def __init__(self, message: str):
        self.message = message

@app.post("/api/chat")
async def chat(request: dict):
    # Not using pydantic strictly as per user's earlier conversation, accepting raw dict
    message = request.get("message", "")
    if not message:
        raise HTTPException(status_code=400, detail="Message is required")
        
    try:
        # Retrieve context
        retriever = vectorstore.as_retriever(search_kwargs={"k": 3})
        docs = retriever.invoke(message)
        context = "\n\n".join(doc.page_content for doc in docs)
        
        if using_mock:
            # Fake response if no LLM key
            response_text = f"Mock LLM Response. I read your documents. I found this context:\n'{context[:100]}...'\n\nPlease add GROQ_API_KEY environment variable to use real AI!"
            return {"response": response_text, "context": context}
            
        # Use real LLM
        template = """You are CortexAI (MindTrace), the user's personal knowledge brain. 
Answer the question based ONLY on the following context. If you don't know, say you don't know.

Context:
{context}

Question: {question}

Answer:"""
        prompt = PromptTemplate.from_template(template)
        
        chain = prompt | llm | StrOutputParser()
        response = chain.invoke({"context": context, "question": message})
        
        return {"response": response, "context": context}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
