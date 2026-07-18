from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

model = SentenceTransformer(          #it downlod nd load deep learning model this model convert text into embeddings'
    "all-MiniLM-L6-v2"
)


def calculate_semantic_score(     #it calculate the semantic score btw resume and job description
        resume_text: str,
        job_description: str
):
    """
    Calculate semantic similarity
    between resume and job description
    """

    #convert text into vector embeddings
    resume_embedding = model.encode(
        [resume_text]
    )

    jd_embedding = model.encode(
        [job_description]
    )

    #compare embeddings
    similarity = cosine_similarity(
        resume_embedding,
        jd_embedding
    )[0][0]


    semantic_score = round(
        float(similarity) * 100,
        2
    )

    return{
        "semantic_score":semantic_score
    }