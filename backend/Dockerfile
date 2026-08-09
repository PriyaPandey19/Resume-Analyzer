#give me a small Linux environment that already has python 3.12
FROM python:3.12-slim   

#inside the container, docker create a /app and make it the current directory
WORKDIR /app

#this create a copy of the backend/requirements.txt to /app/requirements.txt
COPY requirements.txt .

#docker install all yours python dependencies inside the image
RUN pip install --no-cache-dir -r requirements.txt

#this copies my entire backend  directory into /app 
COPY . .


RUN mkdir -p uploads

#FASTAPI application will run on 8000 inside the docker
EXPOSE 8000


CMD ["uvicorn","app:app","--host","0.0.0.0", "--port","8000"]