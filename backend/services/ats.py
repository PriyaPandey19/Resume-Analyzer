from services.skill_extractor import extract_skills

def calculate_ats_score(
        resume_skills,
        jd_skills
):
    matched_skills = []

    missing_skills = []

    for skill in jd_skills:

        if skill in resume_skills:
            matched_skills.append(skill)
        else:
            missing_skills.append(skill)

    if len(jd_skills) == 0:
        score = 0
    else:
        score = round(
            (len(matched_skills) / len(jd_skills)) * 100
        ) 

    suggestions = []

    for skill in missing_skills:

        if skill == "AWS":
            suggestions.append(
                "Consider adding AWS certifications or cloud-based projects"
            )    

        elif skill == "FastAPI":
            suggestions.append(
                "Mention FastAPI projects or REST API development experience."
            )    

        else:
            suggestions.append(
                f"Conider adding {skill} to your resume if applicable"
            )    

    return{
        "ats_score":score,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills,
        "suggestions": suggestions
    }                   
