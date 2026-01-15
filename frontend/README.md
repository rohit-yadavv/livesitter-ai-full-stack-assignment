# RTSP Livestream Overlay Web Application

A web application that plays a livestream video from an RTSP source and allows users to create, manage, and display custom overlays on top of the video in real time.

## Project Structure

```
├── backend/                 # Flask Backend (Python)
│   ├── app.py              # Main Flask application
│   ├── config.py           # Configuration settings
│   ├── requirements.txt    # Python dependencies
│   ├── .env.example        # Environment variables template
│   ├── models/
│   │   └── overlay.py      # MongoDB overlay model
│   └── routes/
│       └── overlays.py     # CRUD API routes
│
└── src/                    # React Frontend
    ├── components/
    │   ├── VideoPlayer.tsx      # HLS video player
    │   ├── DraggableOverlay.tsx # Draggable/resizable overlay
    │   └── OverlayPanel.tsx     # Overlay management panel
    ├── hooks/
    │   └── useOverlays.ts       # Overlay state management
    ├── services/
    │   └── overlayApi.ts        # API client for Flask backend
    └── types/
        └── overlay.ts           # TypeScript types
```

## Technology Stack

- **Backend**: Python (Flask) + MongoDB
- **Frontend**: React + TypeScript + Tailwind CSS
- **Video Streaming**: HLS.js (RTSP requires conversion to HLS)

---

## Backend Setup (Flask + MongoDB)

### Prerequisites

1. **Python 3.8+** installed
2. **MongoDB** running locally or a MongoDB Atlas connection

### Installation

```bash
# Navigate to backend folder
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### Configuration

1. Copy the environment template:

   ```bash
   cp .env.example .env
   ```

2. Edit `.env` with your settings:
   ```
   MONGO_URI=mongodb://localhost:27017/
   DATABASE_NAME=rtsp_overlay_db
   HOST=0.0.0.0
   PORT=5000
   ```

### Running the Backend

```bash
python app.py
```

The API will be available at `http://localhost:5000`

---

## Frontend Setup (React)

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies (from project root)
npm install
```

### Configuration

Create a `.env` file in the project root:

```
VITE_API_URL=http://localhost:5000
```

### Running the Frontend

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

---

## RTSP Stream Setup

Browsers cannot play RTSP streams directly. You need to convert RTSP to HLS using one of these methods:

### Option 1: Using RTSP.me (Easiest)

1. Go to [rtsp.me](https://rtsp.me)
2. Enter your RTSP URL
3. Copy the generated HLS URL
4. Paste it in the application

### Option 2: Using FFmpeg

```bash
# Convert RTSP to HLS
ffmpeg -i rtsp://your-stream-url -c:v copy -c:a aac \
  -f hls -hls_time 2 -hls_list_size 5 -hls_flags delete_segments \
  /path/to/output/stream.m3u8
```

### Option 3: Using MediaMTX

1. Download [MediaMTX](https://github.com/bluenviron/mediamtx)
2. Configure to proxy your RTSP stream
3. Access the HLS output URL

---

## API Documentation

### Base URL

```
http://localhost:5000/api
```

### Endpoints

#### Get All Overlays

```
GET /api/overlays
```

**Response:**

```json
[
  {
    "id": "6507f1c3b5d7e2a1f8c9d4e6",
    "type": "text",
    "content": "Hello World",
    "position": { "x": 100, "y": 50 },
    "size": { "width": 200, "height": 50 },
    "style": { "fontSize": 24, "color": "#ffffff" },
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
]
```

#### Get Single Overlay

```
GET /api/overlays/:id
```

#### Create Overlay

```
POST /api/overlays
Content-Type: application/json

{
  "type": "text",
  "content": "New Overlay",
  "position": { "x": 100, "y": 100 },
  "size": { "width": 200, "height": 50 },
  "style": { "fontSize": 18, "color": "#ffffff" }
}
```

**Response:** `201 Created`

```json
{
  "id": "6507f1c3b5d7e2a1f8c9d4e7",
  "type": "text",
  "content": "New Overlay",
  ...
}
```

#### Update Overlay

```
PUT /api/overlays/:id
Content-Type: application/json

{
  "content": "Updated Text",
  "position": { "x": 150, "y": 75 }
}
```

**Response:** `200 OK`

#### Delete Overlay

```
DELETE /api/overlays/:id
```

**Response:** `200 OK`

```json
{
  "message": "Overlay deleted successfully"
}
```

#### Health Check

```
GET /api/health
```

**Response:**

```json
{
  "status": "healthy",
  "database": "connected"
}
```

---

## User Guide

### Playing Livestream

1. Enter your HLS stream URL in the input field (top of video player)
2. Click "Load" or press Enter
3. Use Play/Pause button and volume slider to control playback

**Demo Stream:** The app loads a demo HLS stream by default.

### Managing Overlays

#### Adding Overlays

1. In the right panel, click **"Add Text"** or **"Add Image"**
2. For text: Enter your text content
3. For image: Enter the image URL
4. Click "Add" to create the overlay

#### Positioning Overlays

- **Drag**: Click and drag the overlay to move it
- **Resize**: Drag the corners/edges to resize
- **Click**: Select an overlay to edit its properties

#### Editing Overlays

1. Click on an overlay to select it
2. Use the properties panel to:
   - Change content (text or image URL)
   - Adjust font size (for text overlays)
   - Change colors
3. Changes are saved automatically

#### Deleting Overlays

- Click the **×** button on the overlay, or
- Select the overlay and click "Delete" in the panel

---

## Features

- ✅ HLS livestream playback with controls
- ✅ Text overlay support
- ✅ Image/logo overlay support (via URL)
- ✅ Drag-and-drop positioning
- ✅ Resizable overlays
- ✅ Real-time overlay updates
- ✅ CRUD APIs for overlay management
- ✅ MongoDB persistence

---

## Troubleshooting

### Backend Issues

**MongoDB connection failed:**

- Ensure MongoDB is running: `mongod --dbpath /path/to/data`
- Check MONGO_URI in `.env`

**CORS errors:**

- Backend already includes CORS support
- Ensure frontend URL matches allowed origins

### Frontend Issues

**Video not playing:**

- Ensure URL is HLS format (`.m3u8`)
- Check browser console for errors
- Try the demo stream first

**API connection failed:**

- Ensure backend is running on port 5000
- Check `VITE_API_URL` environment variable

---

## Development

### Running Both Services

Terminal 1 (Backend):

```bash
cd backend && python app.py
```

Terminal 2 (Frontend):

```bash
npm run dev
```

### Building for Production

```bash
npm run build
```

Output will be in the `dist/` folder.
