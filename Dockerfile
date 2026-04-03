# Use an official Node.js runtime as a parent image
FROM node:18-alpine

# Set the working directory to /app
WORKDIR /app

# Copy package.json and package-lock.json (if available)
COPY package*.json ./

# Install application dependencies
RUN npm install

# Bundle the application source inside the Docker image
COPY . .

# Expose the application on port 3000
EXPOSE 3000

# Define the command to run the app
CMD [ "npm", "start" ]
