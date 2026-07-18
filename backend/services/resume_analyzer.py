import re

def analyze_resume_content(text):

    suggestions = []
    raw = text
    text = text.lower()

    # --- section presence ---
    if "project" not in text:
        suggestions.append("Add Projects Section")
    if "skills" not in text:
        suggestions.append("Add Skills Section")
    if "experience" not in text:
        suggestions.append("Add Experience Section")
    if "education" not in text:
        suggestions.append("Add Education Section")
    if "summary" not in text and "objective" not in text:
        suggestions.append("Add a Summary/Objective Section")
    if "certification" not in text and "certificate" not in text:
        suggestions.append("Consider Adding Certifications")

    # --- contact info ---
    if not re.search(r"[\w.+-]+@[\w-]+\.[\w.-]+", raw):
        suggestions.append("Add an Email Address")
    if not re.search(r"linkedin\.com", text):
        suggestions.append("Add a LinkedIn Profile Link")
    if not re.search(r"\+?\d[\d\s().-]{8,}\d", raw):
        suggestions.append("Add a Phone Number")

    # --- content quality ---
    if not re.search(r"\d+%|\$\d+|\d+x|\d{2,}\+", raw):
        suggestions.append("Add Measurable/Quantified Achievements")

    action_verbs = ["led", "built", "developed", "designed", "managed",
                     "created", "improved", "implemented", "launched", "optimized"]
    if not any(v in text for v in action_verbs):
        suggestions.append("Use Stronger Action Verbs (e.g. Built, Led, Optimized)")

    word_count = len(raw.split())
    if word_count < 150:
        suggestions.append("Resume Looks Too Short — Add More Detail")
    elif word_count > 900:
        suggestions.append("Resume Looks Too Long — Trim to 1-2 Pages")

    if "github.com" not in text and "portfolio" not in text:
        suggestions.append("Add a GitHub or Portfolio Link")

    return suggestions