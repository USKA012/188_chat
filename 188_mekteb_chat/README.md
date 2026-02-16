# 💬 Online Chat Application

A real-time online chat application with username creation and multi-user support.

## Features

✅ Create custom usernames  
✅ Real-time message sending and receiving  
✅ Online users list  
✅ User join/leave notifications  
✅ Beautiful, responsive UI  
✅ Timestamps for all messages  
✅ Works with or without server (has fallback mode)  

## Installation & Setup

### Option 1: With WebSocket Server (Multi-user, Recommended)

**Prerequisites:** Node.js installed on your computer

**Steps:**

1. Open PowerShell or Command Prompt in the project folder
2. Install dependencies:
   ```
   npm install
   ```

3. Start the server:
   ```
   npm start
   ```
   
   You should see: `WebSocket server is running on ws://localhost:3000`

4. Open your browser and go to:
   ```
   file:///C:/Users/hp/Desktop/188_mekteb_chat/index.html
   ```

5. Open multiple browser tabs/windows to test multi-user chat
6. Enter a username and start chatting!

### Option 2: Without Server (Single Browser, Fallback Mode)

If you don't have Node.js or just want to test:

1. Simply open `index.html` in your browser
2. The app will work in local mode (messages only visible in that tab)

## How to Use

1. **Enter Username**: Type your username (2-20 characters) and click "Join Chat"
2. **Send Messages**: Type a message and press Enter or click "Send"
3. **View Online Users**: See who's online in the "Online Users" section
4. **Logout**: Click the "Logout" button to leave the chat

## Project Structure

```
188_mekteb_chat/
├── index.html        # Chat UI (open this in browser)
├── server.js         # WebSocket server (Node.js)
├── package.json      # Project dependencies
└── README.md         # This file
```

## Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, WebSocket (ws library)
- **Communication**: WebSocket Protocol

## Default Configuration

- Server Port: `3000`
- WebSocket URL: `ws://localhost:3000`

## Troubleshooting

**"Could not connect to server" message?**
- Make sure `npm start` is running in PowerShell/Command Prompt
- Check that port 3000 is not blocked
- The app will still work in local mode (fallback)

**Can't see other users' messages?**
- Make sure the server is running with `npm start`
- Check both browser tabs are on `file:///` path (not `http://`)
- Refresh the page if needed

**"npm: The term 'npm' is not recognized"?**
- Install Node.js from https://nodejs.org/
- Restart PowerShell after installing

## Customization

You can modify:
- **Colors**: Edit the gradient colors in `<style>` section
- **Port**: Change `PORT = 3000` in `server.js`
- **Server URL**: Change `SERVER_URL` in `<script>` section

## License

MIT
