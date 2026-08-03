import os
import re
from mistralai.client import Mistral
from dotenv import load_dotenv

load_dotenv()

client = Mistral(
    api_key=os.getenv("MISTRAL_API_KEY")
)


def calculate_semantic_score(resume_text: str, job_description: str):
    prompt = f"""
You are an ATS expert.

Compare the following resume with the job description.

Resume:
{resume_text}

Job Description:
{job_description}

Return ONLY a similarity score between 0 and 100.

Example:
82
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

    content = response.choices[0].message.content.strip()

    match = re.search(r"\d+", content)

    if match:
        score = min(100, max(0, int(match.group())))
    else:
        score = 0

    return {
        "semantic_score": score
    }