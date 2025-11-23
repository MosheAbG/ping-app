# 🏓 Ping API Test App

A simple full-stack app demonstrating frontend-backend communication with a single ping-pong endpoint.

## 📦 Project Structure

```
my-ping-app/
├── backend/
│   ├── api/
│   │   └── ping.js          # Ping endpoint handler
│   ├── server.js            # Express server
│   ├── package.json         # Backend dependencies
│   └── node_modules/
├── frontend/
│   ├── index.html           # Frontend UI
│   ├── package.json         # Frontend dependencies
│   └── node_modules/
├── package.json             # Root package (workspaces)
└── README.md
```

## 🚀 Quick Start

### Option 1: Run Both Servers (Recommended)

```powershell
# Install all dependencies
npm install
npm install --workspace=backend
npm install --workspace=frontend

# Start both backend and frontend
npm start
```

Then open:
- 🌐 Frontend: http://localhost:3000
- 🔌 Backend: http://localhost:5000

### Option 2: Run Servers Separately

**Backend:**
```powershell
cd backend
npm install
npm start
# Runs on http://localhost:5000
```

**Frontend (in another terminal):**
```powershell
cd frontend
npm install
npm start
# Runs on http://localhost:3000
```

## 🧪 Testing the App

1. Open http://localhost:3000 in your browser
2. Click the "🚀 Click to Ping Backend" button
3. Watch the response appear in real-time
4. Check the browser console (F12) for details

## 📡 API Endpoints

### Health Check
```
GET http://localhost:5000/health
Response: { "status": "ok" }
```

### Ping Endpoint
```
GET http://localhost:5000/api/ping
Response: {
  "message": "pong",
  "timestamp": "2025-11-22T10:30:45.123Z",
  "status": "success"
}
```

## 🛠️ Tech Stack

**Backend:**
- Node.js
- Express.js
- CORS enabled

**Frontend:**
- Vanilla HTML/CSS/JavaScript
- Fetch API
- http-server

## 📝 How It Works

1. **Frontend** sends a GET request to `/api/ping`
2. **Backend** receives the request in `api/ping.js`
3. **Backend** returns a JSON response with "pong"
4. **Frontend** displays the response message
5. **Console logs** show detailed request/response flow

## 🔍 Debugging

### Check Backend is Running
```powershell
curl http://localhost:5000/health
```

### Check Frontend is Running
Open http://localhost:3000 in browser

### View Logs
- Backend logs appear in terminal where you ran `npm start`
- Frontend logs appear in browser DevTools Console (F12)

## 📦 Dependencies

**Backend:**
- `express@^4.18.2` - Web framework
- `cors@^2.8.5` - Cross-Origin Resource Sharing

**Frontend:**
- `http-server@^14.1.1` - Simple web server

## ✅ Features

- ✅ Simple, easy-to-understand code
- ✅ Full error handling
- ✅ CORS enabled for frontend-backend communication
- ✅ Beautiful UI with real-time feedback
- ✅ Console logging for debugging
- ✅ Responsive design
- ✅ Zero configuration needed

## 🚦 Status Indicators

- **Ready** (Gray) - App is waiting
- **Sending ping...** (Orange) - Request in progress
- **✅ PONG** (Green) - Success!
- **❌ Error** (Red) - Something went wrong

---

**Built with ❤️ - A simple full-stack example**
