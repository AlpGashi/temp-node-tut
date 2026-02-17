const http = require('http')

// const server = http.createServer((request, response)=>{
//     console.log(request)
//     response.write('Welcome to our homepage')
//     response.end()
// })
const server = http.createServer((request, response)=>{
    if(request.url === '/'){
        response.write('Welcome to our homepage')
        response.write('Welcome to our homepage')
        response.end("welcome to our home page")

    } else if(request.url === '/about'){
        response.end('Here is our short history')
    } else {
        response.end(`
            <h1>Oops!</h1>
            <p> We can't seem to find the page you are looking for </p>
            <a href="/"> Back home</a>
        `)
    }
})


server.listen(5000)