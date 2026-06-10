# Cohere

from fastapi import FastAPI
from pydantic import BaseModel
import cohere
from dotenv import load_dotenv
from fastapi.middleware.cors import CORSMiddleware
import os

load_dotenv()

client = cohere.Client(
    api_key=os.getenv("COHERE_API_KEY")
)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str

@app.post("/chat")
async def chat(req: ChatRequest):
    try:
        response = client.chat(
            model="command-a-03-2025",
            message=req.message,
            preamble="You are a helpful AI assistant."
        )
        return {"reply": response.text}
    
    except Exception as e:
        return {"error": str(e)}


# Geminai

# from fastapi import FastAPI
# from pydantic import BaseModel
# import google.generativeai as genai
# from dotenv import load_dotenv
# from fastapi.middleware.cors import CORSMiddleware
# import os

# load_dotenv()

# genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
# model = genai.GenerativeModel("gemini-2.0-flash")
# app = FastAPI()

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# class ChatRequest(BaseModel):
#     message: str

# @app.post("/chat")
# async def chat(req: ChatRequest):
#     try:
#         response = model.generate_content(req.message)
#         return {"reply": response.text}
    
#     except Exception as e:
#         return {"error": str(e)}