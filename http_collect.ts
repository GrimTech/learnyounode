const http = require('http');

const url = process.argv[2];

http.get(url, (response) => {
  // const { statusCode } = response;
  // const contentType = response.headers['content-type'];

    let rawData = '';


    response.setEncoding('utf-8')
    response.on('data', ( data ) => {
        rawData += data;
    })


    response.on('error', (error) => {
        console.error(error.message);
        // Consume response data to free up memory
        response.resume();
        
    })

    response.on('end', () => {
        console.log(rawData.length);
        console.log(rawData);
    });
//   return;
})

// Create a local server to receive data from
const server = http.createServer((req, res) => {
  // res.writeHead(200, { 'Content-Type': 'application/json' });
  // res.end(JSON.stringify({
  //   data: 'Hello World!',
  // }));
});

server.listen(8000);
