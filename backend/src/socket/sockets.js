const {Server, Socket} = require('socket.io')

function intializeSocket(server) {

    const io = new Server(server);

    io.on('connection', (socket) => {
            console.log('A user connected', socket.id);

        socket.on('disconnect', () => {
            console.log('A user Disconnected');
        });
    });
    return io;

}

module.exports = intializeSocket;