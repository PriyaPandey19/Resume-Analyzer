from mistralai.client import Mistral
import os
from dotenv import load_dotenv

load_dotenv()

client = Mistral(
    api_key=os.getenv("MISTRAL_API_KEY")
)

def generate_ai_suggestions(
    resume_text,
    job_description
):

    prompt = f"""
    You are an ATS Resume Expert.

    Resume:
    {resume_text}

    Job Description:
    {job_description}

    Analyze the resume and provide:

    1. ATS improvement suggestions
    2. Missing keywords
    3. Resume improvements

    Give answer in bullet points.
    """

    response = client.chat.complete(
        model="mistral-small-latest",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    return response.choices[0].message.content