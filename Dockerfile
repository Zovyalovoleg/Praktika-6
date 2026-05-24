FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npm run build
RUN rm -rf src

EXPOSE 3000

CMD ["node", "-r", "./polyfill-util-is-object.js", "dist/main.js"]