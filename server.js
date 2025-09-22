const dotenv = require('dotenv').config()
const express = require('express')
const app = express()

const Track = require('./models/track')

const mongoose = require('mongoose')
const morgan = require('morgan')
const cors = require('cors')

const port = process.env.PORT ? process.env.PORT: '3000'

const tracksController = require('./controllers/tracks')

mongoose.connect(process.env.MONGODB_URI)
mongoose.connection.on('connected', () => {
    console.log(`Connected to MONGODB ${mongoose.connection.name}`)
})

app.use(express.json())
app.use(morgan('dev'))
app.use('/tracks', tracksController)



app.listen(port, () => {
    console.log(`The express app is ready on port ${port}`)
})