# ---- Base image ----
FROM node:22-alpine AS base
WORKDIR /opt/app

# ---- Production build stage ----
FROM base AS build
WORKDIR /opt/app
COPY package*.json ./
COPY . .
RUN npm ci
RUN npm run build

# ---- Dependencies stage ----
FROM base AS deps
COPY package*.json ./
RUN npm ci --omit=dev

# ---- Runtime stage (distroless) ----
FROM gcr.io/distroless/nodejs22:nonroot AS runtime
WORKDIR /opt/app

# Copy node_modules
COPY --from=deps /opt/app/node_modules ./node_modules

# Copy sources in order of least often change first
COPY ./api ./api
COPY ./migrations ./migrations
COPY --from=build /opt/app/dist ./dist/

# Set NODE_ENV
ENV NODE_ENV=production

EXPOSE 3000
CMD ["dist/main.js"]
