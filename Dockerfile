FROM node:18-alpine

WORKDIR /usr/src/app

# Install dependencies
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --frozen-lockfile

# Copy source
COPY . .

# Build (if you use a build step)
RUN pnpm run build

EXPOSE 3000

CMD ["pnpm", "run", "start:prod"]
