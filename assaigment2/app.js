const express = require('express')
const app = express()


app.use('/',(req,res,next)=>{
    console.log('first')
    next()
})
app.use('/second',(req,res,next)=>{
    res.send('second')
    
})



app.listen(3000)