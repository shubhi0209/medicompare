require('dotenv').config()
const { Pool } = require('pg')

console.log('DB Config:', {
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    password: process.env.DB_PASSWORD,
})

const pool = new Pool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
})

pool.connect((err) => {
    if (err) {
        console.error('❌ Database connection failed:', err.message)
    } else {
        console.log('✅ Connected to PostgreSQL!')
    }
})

module.exports = pool