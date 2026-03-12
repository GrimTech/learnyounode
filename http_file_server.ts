const http = require('http');
const fs = require('fs');

const port = process.argv[2];
const filePath = process.argv[3];

const sendStream = ( filePath, response ) => {
    const reader = fs.createReadStream(filePath);
    
    // reader.on('data', ( chunk ) => {
    //     fileBuffer += chunk;
    // })
    // return fileBuffer;
    reader.pipe(response);
    reader.on('end', function() { response.end() });

}


// Create a local server to receive data from
const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    sendStream(filePath, res);
//   res.end(JSON.stringify({
//     data: 'Hello World!',
//   }));
});

server.listen(port);
