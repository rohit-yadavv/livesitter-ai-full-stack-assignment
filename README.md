# RTSP Livestream Overlay Editor

A full-stack application for adding and managing real-time overlays on RTSP livestreams. Since browsers cannot play RTSP directly, this application is designed to work with RTSP streams converted to HLS (.m3u8) format.

## 🚀 Quick Start

### 1. Backend Setup (Flask + MongoDB)

Make sure you have MongoDB running locally or a connection string ready.

```bash
cd backend

# Create and activate virtual environment
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
copy .env.example .env
# Or on macOS/Linux: cp .env.example .env

# Run the server
python app.py
```

The backend starts at `http://localhost:5000`.

### 2. Frontend Setup (React + Vite)

```bash
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

The frontend starts at `http://localhost:5173`.

---

## 📹 How to provide/change the RTSP URL

### In the Application

1. Open the application in your browser.
2. At the top of the video player, you will see an input field.
3. Paste your **HLS Stream URL** (ending in `.m3u8`) or a hosted video URL.
4. Click **"Load Stream"**.
5. The application will remember this URL during your session.

### Technical Note: Conversion

Browsers do not support the RTSP protocol natively. You must convert your RTSP stream to HLS. You can use **FFmpeg** for this:

```bash
ffmpeg -i rtsp://your-camera-ip:554/stream \
  -c:v copy -c:a aac \
  -f hls -hls_time 2 -hls_list_size 3 \
  -hls_flags delete_segments \
  output.m3u8
```

Then, serve the `output.m3u8` and its segments (`.ts` files) via a web server and use that URL in this application.

---

## 🛠️ API Documentation

All endpoints are prefixed with `/api`.

### Endpoints Summary

| Method   | Endpoint         | Description                  |
| -------- | ---------------- | ---------------------------- |
| `GET`    | `/overlays`      | Get all stored overlays      |
| `GET`    | `/overlays/<id>` | Get a specific overlay by ID |
| `POST`   | `/overlays`      | Create a new overlay         |
| `PUT`    | `/overlays/<id>` | Update an existing overlay   |
| `DELETE` | `/overlays/<id>` | Delete an overlay            |
| `GET`    | `/health`        | API health check             |

### Examples

#### 1. Create an Overlay

**`POST /api/overlays`**

```json
{
  "type": "text",
  "content": "Live Camera 01",
  "position": { "x": 100, "y": 100 },
  "size": { "width": 200, "height": 50 },
  "style": {
    "fontSize": 24,
    "fontColor": "#ffffff",
    "backgroundColor": "rgba(0,0,0,0.7)"
  }
}
```

#### 2. Update an Overlay

**`PUT /api/overlays/<id>`**

```json
{
  "position": { "x": 150, "y": 200 },
  "content": "Updated Label"
}
```

#### 3. Delete an Overlay

**`DELETE /api/overlays/<id>`**
Response: `{"message": "Overlay deleted successfully"}`

---

## 🏗️ Project Structure

- **`/backend`**: Flask API using MongoDB for persistence.
- **`/frontend`**: React application with TailwindCSS and ShadCN UI.
- **`/models`**: MongoDB data schemas.
- **`/routes`**: API route definitions.

## 📝 Features

- **Real-time Drag & Drop**: Move and resize overlays directly on the video.
- **Persistent Storage**: All changes are saved to MongoDB.
- **Visual Properties Editor**: Change colors, font size, and background opacity with immediate feedback.
- **HLS Support**: High-performance streaming using HLS.js.
