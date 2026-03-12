const http = require('http');
const fs = require('fs');
const map = require('through2-map');

const port = process.argv[2];

let server = http.createServer(function (req, res) {
    if (req.method !== 'POST') {
        res.writeHead(400, { 'content-type': 'text/plain' });
        return res.end('send me a POST\n');
    }

    res.writeHead(200, { 'content-type': 'text/plain' });

    req.pipe( map ( (chunk) => {
        return chunk.toString().toUpperCase();
    }) ).pipe(res);

});

server.listen(port);
