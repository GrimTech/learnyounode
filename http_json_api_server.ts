const http = require('http');
const url = require('url');

const port = Number(process.argv[2]);

const server = http.createServer(function (req, res) {
    let route = url.parse(req.url, true);
    let date = new Date(route.query.iso);
    let resCode = 404;
    let resHeaders = {};
    let response = null;

    if (req.method !== 'GET') {
        resCode = 400;
        resHeaders = { 'content-type': 'text/plain' };
        response = 'send me a GET\n';
    }

    if (route.pathname === '/api/parsetime') {
        resCode = 200;
        resHeaders = { 'content-type': 'application/json'};
        response = {
            "hour": date.getHours(),
            "minute": date.getMinutes(),
            "second": date.getSeconds()
        };
    }
    if (route.pathname === '/api/unixtime') {
        resCode = 200;
        resHeaders = { 'content-type': 'application/json'};
        response = {
            'unixtime': date.getTime()
        };

    }

    res.writeHead(resCode, resHeaders);
    return res.end(JSON.stringify(response));
});

server.listen(port);