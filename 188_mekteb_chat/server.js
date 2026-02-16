const WebSocket = require('ws');
const http = require('http');

// Create HTTP server
const server = http.createServer();

// Create WebSocket server
const wss = new WebSocket.Server({ server });

// Store connected users
const users = new Map();

// Handle WebSocket connections
wss.on('connection', (ws) => {
    console.log('New client connected');

    ws.on('message', (message) => {
        try {
            const data = JSON.parse(message);

            if (data.type === 'join') {
                // User joins the chat
                const username = data.username;
                users.set(ws, username);
                
                console.log(`${username} joined the chat`);

                // Notify all users about the new user
                broadcastMessage({
                    type: 'user-joined',
                    username: username,
                    users: Array.from(users.values())
                });

            } else if (data.type === 'message') {
                // User sends a message
                const username = users.get(ws);
                
                if (username) {
                    console.log(`${username}: ${data.text}`);
                    
                    // Broadcast message to all users
                    broadcastMessage({
                        type: 'message',
                        username: username,
                        text: data.text,
                        timestamp: new Date().toISOString()
                    });
                }

            } else if (data.type === 'leave') {
                // User leaves the chat
                const username = users.get(ws);
                if (username) {
                    users.delete(ws);
                    console.log(`${username} left the chat`);
                    
                    broadcastMessage({
                        type: 'user-left',
                        username: username,
                        users: Array.from(users.values())
                    });
                }
            }

        } catch (error) {
            console.error('Error handling message:', error);
        }
    });

    ws.on('close', () => {
        // Handle user disconnect
        const username = users.get(ws);
        if (username) {
            users.delete(ws);
            console.log(`${username} disconnected`);
            
            broadcastMessage({
                type: 'user-left',
                username: username,
                users: Array.from(users.values())
            });
        }
    });

    ws.on('error', (error) => {
        console.error('WebSocket error:', error);
    });
});

// Function to broadcast message to all connected clients
function broadcastMessage(data) {
    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify(data));
        }
    });
}

// Start the server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`WebSocket server is running on ws://localhost:${PORT}`);
});
