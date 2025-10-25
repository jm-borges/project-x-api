# --- Stage 1: Build ---
FROM node:20-alpine AS build

# Set working directory
WORKDIR /app

# Copy package.json + package-lock.json first for caching
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY ./src ./src
COPY tsconfig*.json ./

# Build TypeScript
RUN npm run build

# --- Stage 2: Production ---
FROM node:20-alpine

WORKDIR /app

# Copy only production dependencies
COPY package*.json ./
RUN npm ci --only=production

# Copy built files from previous stage
COPY --from=build /app/dist ./dist

# Expose port
EXPOSE 3000

# Start the app
CMD ["node", "dist/server.js"]
