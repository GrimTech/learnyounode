const http = require('http');

const url = process.argv[2];
const url2 = process.argv[3];
const url3 = process.argv[4];


const httpGet = (url) => {
  return new Promise((resolve, reject) => {
    const req = http.get(url, (response) => {
      let rawData = '';
      
      response.setEncoding('utf8');
      response.on('data', (chunk) => { rawData += chunk; });
      response.on('end', () => { resolve(rawData); });
      response.on('error', (err) => { reject(err); });
    });

    req.on('error', (err) => { reject(err); });
  });
};

const juggle_async_get = async () => {
    try {
        const data1 = await httpGet(url);
        console.log(data1);

        const data2 = await httpGet(url2);
        console.log(data2);

        const data3 = await httpGet(url3);
        console.log(data3);
    }
     catch (error) {
        console.error('Request failed:', error.message);
    }
    
}

juggle_async_get();

// http.get(url, (response) => {
//   // const { statusCode } = response;
//   // const contentType = response.headers['content-type'];

//     let rawData = '';


//     response.setEncoding('utf-8')
//     response.on('data', ( data ) => {
//         rawData += data;
//     })


//     response.on('error', (error) => {
//         console.error(error.message);
//         // Consume response data to free up memory
//         response.resume();
        
//     })

//     response.on('end', () => {
//         console.log(rawData.length);
//         console.log(rawData);
//     });
// //   return;
// })

// Create a local server to receive data from

const server = http.createServer((req, res) => {
  // res.writeHead(200, { 'Content-Type': 'application/json' });
  // res.end(JSON.stringify({
  //   data: 'Hello World!',
  // }));
});

server.listen(8000);
