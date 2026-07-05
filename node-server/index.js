const  http = require('http')
const server = http.createServer((req , res) => {

    if(req.url === '/'){
        res.writeHead(200 , {'content-type' : 'type/plain'})
        res.end('Hello from node server')
    }

})

server.listen(5000 , () =>{
    console.log('server runing on port 5000');
})