import os
import json
from mistralai.client import Mistral
from dotenv import load_dotenv

load_dotenv()

client = Mistral(
    api_key=os.getenv("MISTRAL_API_KEY")
)

def generate_corrected_resume(resume_text, job_description):
    """
    Uses Mistral to rewrite the resume in a structured JSON format,
    optimized for the given job description
    """

    prompt = f"""
    You are an expert resume writer specializing in ATS optimization.

    Original Resume:
    {resume_text}

    Job Description:
    {job_description}

    Rewrite this resume to be ATS-optimized for the job description above.
    Improve wording, add relevant keywords naturally, and quantify achievements
    where reasonable, but do NOT invent companies, job titles, or dates that
    are not implied by the original resume.
 
    Respond with ONLY valid JSON, no markdown, no code fences, no explanation.
    Use exactly this schema:
 
    {{
      "name": "string",
      "title": "string (e.g. Full Stack Developer)",
      "summary": "string, 2-4 sentences",
      "skills": {{
        "Frontend": ["skill1", "skill2"],
        "Backend": ["skill1", "skill2"],
        "Databases": ["skill1", "skill2"],
        "Tools": ["skill1", "skill2"]
      }},
      "projects": [
        {{
          "title": "string",
          "bullets": ["achievement 1", "achievement 2", "achievement 3"]
        }}
      ],
      "education": [
        {{
          "degree": "string",
          "institution": "string",
          "details": "string, e.g. graduation year, CGPA"
        }}
      ],
      "certifications": ["cert1", "cert2"]
    }}
    """

    response = client.chat.complete(
        model="mistral-small-latest",
        messages=[
            {
                "role":"user",
                "content":prompt
            }
        ],
        response_format={"type":"json_object"}
    )

    raw_content = response.choices[0].message.content

    try:
        resume_json = json.loads(raw_content)
    except json.JSONDecodeError:
        raise ValueError("Mistral did not return valid JSON for resume generation")

    return resume_json    