# Production image for apps/web (next start on port 3000). Used by Coolify.
FROM node:26-slim
WORKDIR /app
RUN npm install -g pnpm@12.29.0
COPY . .
RUN pnpm install --frozen-lockfile && pnpm --filter web build
ENV NODE_ENV=production
EXPOSE 3000
CMD ["pnpm", "--filter", "web", "start", "-H", "0.0.0.0", "-p", "3000"]
