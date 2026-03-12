const http = require('http');

const url = process.argv[2];

http.get(url, (response) => {
  // const { statusCode } = response;
  // const contentType = response.headers['content-type'];
  response.setEncoding('utf-8')
  response.on('data', ( data ) => {
    console.log( data );
  })


  // let error;
  // // Any 2xx status code signals a successful response but
  // // here we're only checking for 200.
  // if (statusCode !== 200) {
  //   error = new Error('Request Failed.\n' +
  //                     `Status Code: ${statusCode}`);
  // } else if (!/^application\/json/.test(contentType)) {
  //   error = new Error('Invalid content-type.\n' +
  //                     `Expected application/json but received ${contentType}`);
  // }

  // response.on('error', (error) => {
  //   console.error(error.message);
  //   // Consume response data to free up memory
  //   response.resume();
  //   // return;
  // })

  // res.setEncoding('utf8');
  // let rawData = '';
  // res.on('data', (chunk) => { rawData += chunk; });
  // response.on('end', () => {
  //   return;
  // });
  // return;
})

// Create a local server to receive data from
const server = http.createServer((req, res) => {
  // res.writeHead(200, { 'Content-Type': 'application/json' });
  // res.end(JSON.stringify({
  //   data: 'Hello World!',
  // }));
});

server.listen(8000);
