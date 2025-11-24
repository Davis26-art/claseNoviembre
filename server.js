const http = require('http');
const server = http.createServer((req, res) => {
    if (req.url === '/primero') {
        res.statusCode = 200;
        res.setHeader('content-type', 'text/plain');
        // res.write('El primer texto del Servidor \n');
        res.end('Primera vista.');
    } else if (req.url === '/segundo') {
        res.statusCode = 200;
        res.setHeader('content-type', 'text/plain');
        // res.write('El primer texto del Servidor \n');
        res.end('Segunda vista.');
    } else if (req.url === '/tercero') {
        res.statusCode = 200;
        res.setHeader('content-type', 'text/plain');
        // res.write('El primer texto del Servidor \n');
        res.end('Tercera vista.');
    } else {
        res.statusCode = 200;
        res.setHeader('content-type', 'text/plain');
        // res.write('El primer texto del Servidor \n');
        res.end('Pagina no encontrada.');
    }


});

const port = 3000;
server.listen(port, () => {
    console.log(`El servidor esta conectado en http://localhost:${port}`);
});

