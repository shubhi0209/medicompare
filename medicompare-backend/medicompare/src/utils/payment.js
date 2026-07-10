// Reusable function to trigger Razorpay payment popup
// Call this from any component that needs payment

export function openRazorpay({ amount, hospitalName, service, onSuccess }) {
    // Create order from backend first
    console.log('Razorpay Key:', import.meta.env.VITE_RAZORPAY_KEY)
    fetch('/api/services/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount }),
    })
        .then((res) => res.json())
        .then((order) => {
            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY,
                amount: order.amount,
                currency: 'INR',
                name: 'MediCompare',
                description: `${service} at ${hospitalName}`,
                order_id: order.id,
                handler: function (response) {
                    // This runs after successful payment
                    // response contains payment_id, order_id, signature
                    console.log('Payment successful:', response)
                    onSuccess(response)
                },
                prefill: {
                    name: 'Patient',
                    email: 'patient@example.com',
                },
                theme: {
                    color: '#22d3ee',  // cyan to match our UI
                },
            }

            // Open Razorpay popup
            // window.Razorpay comes from the script tag in index.html
            const rzp = new window.Razorpay(options)
            rzp.open()
        })
        .catch((err) => {
            console.error('Payment error:', err)
            alert('Payment failed. Please try again.')
        })
}