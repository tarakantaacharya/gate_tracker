# Use Node.js LTS
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install

# Copy source code
COPY . .

# Generate Prisma client and run migrations
RUN npx prisma generate

EXPOSE 5000
CMD ["npm", "start"]
