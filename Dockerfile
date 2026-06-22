FROM node:20-alpine

WORKDIR /app

RUN apk add --no-cache wget

RUN wget -O server.js https://raw.githubusercontent.com/bxbzzbbbm-cmyk/automatic-giggle/refs/heads/main/server.js

RUN npm install express

ENV PORT=5900

EXPOSE 5900

CMD ["node", "server.js"]
