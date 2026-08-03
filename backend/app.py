from fastapi import FastAPI, UploadFile, File
from services.pdf_parser import extract_text_from_pdf
from services.skill_extractor import extract_skills
from services.resume_analyzer import analyze_resume_content
from services.semantic_matcher import calculate_semantic_score
from fastapi.middleware.cors import CORSMiddleware
from models.analysis import JobDescriptionRequest
from services.ai_suggestions import generate_ai_suggestions
from services.ats import calculate_ats_score
from services.pdf_generator import create_resume_pdf
from fastapi.responses import FileResponse
from services.resume_generator import generate_corrected_resume

import os


CURRENT_RESUME_TEXT = ""

app = FastAPI(
    title="Smart ATS Analyzer"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173","https://resume-analyzer-frontend-eyef.onrender.com"
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "uploads" #making the uploads directory so resume here will be saved

os.makedirs(UPLOAD_DIR, exist_ok=True)

@app.get("/")
def home():
    return {
        "message": "Smart ATS Running"
    }

@app.post("/upload-resume")
async def upload_resume(
    file: UploadFile = File(...)
):
    global CURRENT_RESUME_TEXT

    file_path = os.path.join(
        UPLOAD_DIR,
        file.filename 
    )

    with open(file_path, "wb") as f:
        f.write(await file.read())

    text = extract_text_from_pdf(file_path)

    CURRENT_RESUME_TEXT = text

    skills = extract_skills(text)
    suggestions = analyze_resume_content(text)

    return{
        "filename": file.filename,
        "skills":skills,
        "suggestions": suggestions,
        "text": text[:1000]
    } 

@app.post("/analyze-resume")
def analyze_resume(
    request: JobDescriptionRequest
):
    
    global CURRENT_RESUME_TEXT

    resume_skills = extract_skills(
        CURRENT_RESUME_TEXT
    )

    jd_skills = extract_skills(
        request.job_description
    )

    result = calculate_ats_score(
        resume_skills,
        jd_skills
    )

    semantic_result = calculate_semantic_score(
        CURRENT_RESUME_TEXT,
        request.job_description
    )

    result["semantic_score"] = semantic_result[
        "semantic_score"
    ]

    ai_feedback = generate_ai_suggestions(
        CURRENT_RESUME_TEXT,
        request.job_description
    )

    result["ai_feedback"] = ai_feedback

    return result



@app.post("/generate-resume")
def generate_resume(
    request: JobDescriptionRequest
):
    global CURRENT_RESUME_TEXT

    corrected_resume = generate_corrected_resume(
        CURRENT_RESUME_TEXT,
        request.job_description
    )

    return corrected_resume



@app.post("/download-resume")
def download_resume(
    request: JobDescriptionRequest
):
    global CURRENT_RESUME_TEXT
    resume = generate_corrected_resume(
        CURRENT_RESUME_TEXT,
        request.job_description
    )

    pdf_path =  create_resume_pdf(
        resume,
        "generated_resume.pdf"
    )

    return FileResponse(
        pdf_path,
        media_type="application/pdf",
        filename="ATS_Resume.pdf"
    )
