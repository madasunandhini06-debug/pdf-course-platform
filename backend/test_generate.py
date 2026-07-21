import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))

model = genai.GenerativeModel("gemini-3.1-flash-lite")

try:
    response = model.generate_content("Say Hello")
    print(response.text)
except Exception as e:
    print(e)