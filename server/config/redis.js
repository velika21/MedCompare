const { Redis } = require('@upstash/redis')

const client = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
})

// Never let a slow or dead cache hold up a request
const withTimeout = (p) =>
  Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('redis timeout')), 1500))])

module.exports = {
  get: (k) => withTimeout(client.get(k)),
  set: (k, v, o) => withTimeout(client.set(k, v, o)),
}

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
})

module.exports = redis
