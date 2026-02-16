const express = require('express')
const app = express()
const mainRoute = require('./routes/main')
const usersRoute = require('./routes/users')
const path = require('path')

app.use(express.static(path.join(__dirname, 'public')))

app.use(mainRoute)
app.use(usersRoute)



app.listen(3001)