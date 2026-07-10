// server.js
require('dotenv').config()
const express = require('express')
const cors = require('cors')


const servicesRouter = require('./routes/services')

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
// Why cors? — React runs on port 5173, backend on 5000
// Browsers block cross-origin requests by default — cors allows it
app.use(cors())
app.use(express.json()) // parses incoming JSON request bodies

// Routes
// Any request to /api/services goes to servicesRouter
app.use('/api/services', servicesRouter)

// Health check — just to confirm server is running
app.get('/', (req, res) => {
    res.json({ message: '🏥 MediCompare API is running!' })
})

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`)
})