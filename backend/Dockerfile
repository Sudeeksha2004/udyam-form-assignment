# backend/Dockerfile
FROM node:18

WORKDIR /app

# Copy package.json & package-lock.json first for caching
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of your backend code
COPY . .

EXPOSE 5001

CMD ["node", "server.js"]
