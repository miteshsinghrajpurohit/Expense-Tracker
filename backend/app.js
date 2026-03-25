const express = require('express')
const cors = require('cors');
const { db } = require('./db/db');
const { readdirSync } = require('fs')
const client = require('prom-client');   // ✅ NEW

const app = express()

require('dotenv').config()

const PORT = process.env.PORT

// ================= PROMETHEUS SETUP =================

// Create Registry
const register = new client.Registry();

// Collect default metrics (CPU, memory, event loop, etc.)
client.collectDefaultMetrics({ register });

// Custom metric (API request counter)
const httpRequestCounter = new client.Counter({
    name: 'http_requests_total',
    help: 'Total number of HTTP requests',
    labelNames: ['method', 'route', 'status']
});

register.registerMetric(httpRequestCounter);

// Middleware to track requests
app.use((req, res, next) => {
    res.on('finish', () => {
        httpRequestCounter.inc({
            method: req.method,
            route: req.originalUrl,
            status: res.statusCode
        });
    });
    next();
});

// Metrics endpoint (IMPORTANT)
app.get('/metrics', async (req, res) => {
    res.set('Content-Type', register.contentType);
    res.end(await register.metrics());
});

// ================= MIDDLEWARES =================

app.use(express.json())
app.use(cors())

// ================= ROUTES =================

readdirSync('./routes').map((route) =>
    app.use('/api/v1', require('./routes/' + route))
)

// ================= SERVER =================

const server = () => {
    db()
    app.listen(PORT, () => {
        console.log('listening to port:', PORT)
        console.log(`Metrics available at: http://localhost:${PORT}/metrics`)
    })
}

server()