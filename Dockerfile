# Build stage
FROM oven/bun:1 AS builder

WORKDIR /app

# Copy package files
COPY package.json bun.lockb* ./

# Install dependencies
RUN bun install --frozen-lockfile

# Copy source code
COPY . .

# Build the application with Vite
RUN bun run build

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]