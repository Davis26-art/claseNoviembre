const http = require('http');

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('content-type', 'text/plain');

    if (req.url === '/primero') {
        res.end('Primera vista.');
    } else if (req.url === '/segundo') {
        res.end('Segunda vista.');
    } else if (req.url === '/tercero') {
        res.end('Tercera vista.');
    } else {
        res.end('Página no encontrada.');
    }
});

const port = 3000;

server.listen(port, () => {
    console.log(`El servidor está conectado en http://localhost:${port}`);
});
