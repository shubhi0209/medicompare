// routes/services.js
const express = require('express')
const router = express.Router()
const pool = require('../db')
const Razorpay = require('razorpay')
// GET /api/services
// Returns all hospital services
router.get('/', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM services ORDER BY id ASC'
        )
        res.json(result.rows)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Server error' })
    }
})

// GET /api/services/:id
// Returns one hospital by id
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params
        const result = await pool.query(
            'SELECT * FROM services WHERE id = $1', [id]
            //                                 ↑
            // $1 is a placeholder — prevents SQL injection
            // same concept as PreparedStatement in Java
        )

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Hospital not found' })
        }

        res.json(result.rows[0])
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Server error' })
    }
})
// POST /api/services/create-order
// Creates a Razorpay order — frontend calls this before showing payment popup
router.post('/create-order', async (req, res) => {
    try {
        const { amount } = req.body  // amount in rupees from frontend

        const razorpay = new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID,
            key_secret: process.env.RAZORPAY_KEY_SECRET,
        })

        const order = await razorpay.orders.create({
            amount: amount * 100,  // Razorpay uses paise (1 rupee = 100 paise)
            currency: 'INR',
            receipt: `receipt_${Date.now()}`,
        })

        res.json(order)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Could not create order' })
    }
})
module.exports = router