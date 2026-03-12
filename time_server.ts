const net = require('net')

const port = process.argv[2];

const formatDate = (date) => {
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  const hour = date.getHours().toString().padStart(2, '0');
  const minute = date.getMinutes().toString().padStart(2, '0');

  return `${year}-${month}-${day} ${hour}:${minute}`;
}

const server = net.createServer(function (socket) {
    socket.write(formatDate(new Date()));
    socket.end('\n');
})

server.listen({
  host: 'localhost',
  port: Number(port),
  exclusive: true,
});