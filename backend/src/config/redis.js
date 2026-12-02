const { createClient } = require('redis');

const redisClient = createClient({
    username: 'default',
    // store the redis pass into env
    password:process.env.REDIS_PASS,
    socket: {
        host: process.env.REDIS_HOST,
        port: process.env.REDIS_PORT
    }
});

module.exports = redisClient

