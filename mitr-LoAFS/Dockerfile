# Build the frontend
FROM node:20 AS frontend-build

WORKDIR /usr/src/frontend

COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# Build the backend
FROM node:20 AS backend

WORKDIR /usr/src/app
COPY backend/package*.json ./
RUN npm install
COPY backend/ ./
COPY --from=frontend-build /usr/src/frontend/build ../frontend/build

EXPOSE 5000

CMD ["node", "app.js"]
