# Use official Node 18 image
FROM node:18

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json first
COPY package*.json ./

# Install dependencies inside container
RUN npm install --legacy-peer-deps

# Copy the rest of the source code
COPY . .

# Ensure node_modules permissions are correct
RUN ls -la node_modules

# Expose port for React
EXPOSE 3000

# Start the app
CMD ["npm", "start"]
