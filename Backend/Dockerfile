FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

# Mở cổng server của bạn (kiểm tra trong Server.js hoặc .env xem là 3000, 5000 hay 8080 để sửa lại cho khớp)
EXPOSE 5000

CMD ["node", "Server.js"]