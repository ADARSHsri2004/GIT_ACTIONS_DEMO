import express from 'express'

const app = express()
const PORT = process.env.PORT || 8080
app.get('/', (req, res) => {
    return res.json({
        msg: 'hellooooo...........'
    })
})
app.listen(PORT, () => {
    console.log('Server running at 8080')
})