from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer
)

from reportlab.lib.styles import getSampleStyleSheet


def create_resume_pdf(resume, filename):

    doc = SimpleDocTemplate(filename)

    styles = getSampleStyleSheet()

    content = []

    # Name
    content.append(
        Paragraph(resume["name"], styles["Title"])
    )

    # Title
    content.append(
        Paragraph(resume["title"], styles["Heading2"])
    )

    content.append(Spacer(1, 10))

    # Summary
    content.append(
        Paragraph("Professional Summary", styles["Heading2"])
    )

    content.append(
        Paragraph(resume["summary"], styles["BodyText"])
    )

    content.append(Spacer(1, 10))

    # Skills
    content.append(
        Paragraph("Skills", styles["Heading2"])
    )

    for category, skills in resume["skills"].items():

        content.append(
            Paragraph(
                f"<b>{category}</b>: {', '.join(skills)}",
                styles["BodyText"]
            )
        )

    content.append(Spacer(1, 10))

    # Projects
    content.append(
        Paragraph("Projects", styles["Heading2"])
    )

    for project in resume["projects"]:

        content.append(
            Paragraph(
                project["title"],
                styles["Heading3"]
            )
        )

        for bullet in project["bullets"]:

            content.append(
                Paragraph(
                    f"• {bullet}",
                    styles["BodyText"]
                )
            )

    content.append(Spacer(1, 10))

    # Education
    content.append(
        Paragraph("Education", styles["Heading2"])
    )

    for edu in resume["education"]:

        content.append(
            Paragraph(
                f"{edu['degree']} - {edu['institution']}",
                styles["BodyText"]
            )
        )

        content.append(
            Paragraph(
                edu["details"],
                styles["BodyText"]
            )
        )

    content.append(Spacer(1, 10))

    # Certifications
    content.append(
        Paragraph("Certifications", styles["Heading2"])
    )

    for cert in resume["certifications"]:

        content.append(
            Paragraph(
                cert,
                styles["BodyText"]
            )
        )

    doc.build(content)

    return filename