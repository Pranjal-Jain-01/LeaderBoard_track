const app = require('./src/app');
const connectDB = require('./src/db/db')
require('dotenv').config();
const http = require('http');
const intializeSocket = require('./src/socket/sockets');
const redisClient = require('./src/config/redis');
const server = http.createServer(app);
const io = intializeSocket(server);
const port = process.env.PORT || 3000;
connectDB();

redisClient.connect();
console.log("connected to redis");

server.listen(port, () => {
    console.log(`Server running on port ${port} `)
});




