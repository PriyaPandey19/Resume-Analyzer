#start with docker image that already has Node.js 22 installed
FROM node:22-alpine AS build

#this create and enter a folder /app
WORKDIR /app

#this copies your frontend package file into the continer
COPY package*.json ./

#docker install your react project dependencies
RUN npm ci

#docker copies the rest of your frontend project
COPY . .

#this is where react application is compiled/built for production
RUN npm run build

#nginx is a web server
#instaed of using Node to serve your React application, WE'll use Nginx
FROM nginx:alpine

#
COPY --from=build /app/dist /usr/share/nginx/html

#nginx server listen to port 80
EXPOSE 80

#when the container start, run nginx
CMD ["nginx","-g","daemon off;"]


