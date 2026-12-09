const express = require('express')
const path = require('path')
const bodyParser = require('body-parser')

const indexRouter = require('./routes/index.js')

// Import the API routes from routes/api.js
const apiRouter = require('./routes/api.js')

const app = express()

// Enable parsing of POST request body
app.use(bodyParser.urlencoded({ extended: false }))
app.use(express.json())

// Static files
const staticFileLocation = path.join(__dirname, 'public')
app.use(express.static(staticFileLocation))

// Views
app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'hbs')

// Main routes
app.use('/', indexRouter)

// API routes
app.use('/api', apiRouter)

// Start server
const port = process.env.PORT || 3000

const server = app.listen(port, function() {
    console.log('Express server running on port', port)
})

// import the configured web application
const app = require('./app')

// Azure will set process.env.PORT, otherwise use 3000
const port = process.env.PORT || 3000

// Start server running
let server = app.listen(port, function() {
    console.log('Express server running on port', port)
})