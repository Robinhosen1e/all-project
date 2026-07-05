const express = require('express');
const app = express();
var cors = require('cors');
const port = process.env.PORT || 8001 


app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Hello World!')
})

const user = [
    {id: 1 , name: "Robin" , email: "nikivabo@gmail.com"},
    {id: 2 , name: "sojon" , email: "ciki@gmail.com"},
    {id: 3 , name: "Rakib" , email: "vabo@gmail.com"}
]

app.get('/user', (req, res) => {
  res.send(user)
})

app.post('/users', (req , res) =>{
    console.log('server working');
    res.send({success: true, massage: 'Server Working'})
})

app.get('/products', (req, res) => {
  res.send('Product are coming soon!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
