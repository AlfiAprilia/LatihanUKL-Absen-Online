import express from 'express'
import users from './routes/user.routes.js'
import absen from './routes/kehadiran.routes.js'

const app = express()
const port = 2002
app.use(express.json())

app.use('/api/user', users)
app.use('/api/hadir', absen)

app.listen(port, () => {
    console.log("Running on port" +port)
}) 