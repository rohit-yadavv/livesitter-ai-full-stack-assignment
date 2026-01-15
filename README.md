# RTSP Livestream Overlay Editor

A full-stack application for adding and managing real-time overlays on RTSP livestreams (converted to HLS for browser playback). Built with React (frontend) and Flask (backend).

> **Note**: RTSP streams cannot be played directly in browsers. This application expects RTSP streams to be converted to HLS (.m3u8) format using a media server like FFmpeg, Wowza, or similar streaming software.

## Features

- **RTSP Stream Support**: View RTSP streams converted to HLS format
- **Overlay Management**: Add, edit, and delete text/image overlays
- **Drag & Drop**: Intuitive overlay positioning with visual feedback
- **Real-time Updates**: Changes reflect immediately on the video
- **Persistent Storage**: MongoDB backend for overlay data
- **Responsive UI**: Clean, modern interface using ShadCN UI components

## Tech Stack

### Frontend

- **React** with TypeScript
- **Vite** for build tooling
- **TailwindCSS** for styling
- **ShadCN UI** for components
- **HLS.js** for video streaming
- **react-rnd** for draggable overlays

### Backend

- **Python Flask** REST API
- **MongoDB** for data persistence
- **Flask-CORS** for cross-origin support

## Prerequisites

- **Node.js** (v16 or higher)
- **Python** (v3.8 or higher)
- **MongoDB** (running locally or remote)

## Installation

### Backend Setup

```bash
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

# Create .env file (copy from .env.example)
cp .env.example .env

# Edit .env with your MongoDB URI
# MONGO_URI=mongodb://localhost:27017/

# Run the server
python app.py
```

The backend will start on `http://localhost:5000`

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

The frontend will start on `http://localhost:5173`

## Usage

### Converting RTSP to HLS

Since browsers cannot play RTSP streams directly, you need to convert them to HLS format. Here's how:

#### Using FFmpeg (Recommended)

```bash
# Convert RTSP stream to HLS
ffmpeg -i rtsp://your-camera-ip:554/stream \
  -c:v copy -c:a aac \
  -f hls -hls_time 2 -hls_list_size 3 \
  -hls_flags delete_segments \
  output.m3u8
```

#### Using a Media Server

- **Wowza Streaming Engine**: Configure RTSP source and enable HLS output
- **Nginx with RTMP module**: Set up RTSP input and HLS transcoding
- **VLC**: Can convert RTSP to HLS with proper configuration

### Using the Application

1. **Load Stream**:
   - Enter your HLS stream URL (`.m3u8`) or the URL where your converted stream is hosted
   - Click "Load Stream" button (shows loading indicator)
   - Stream will start playing automatically when loaded
2. **Add Overlay**:
   - Click "Add New Overlay" in the sidebar
   - Choose Text or Image
   - Enter content and click "Add"
3. **Edit Overlay**:
   - Click on a layer in the layers list
   - Modify properties (text, colors, position, size)
   - Click "Save Changes"
4. **Move/Resize**: Drag overlays on the video or use resize handles
5. **Delete**: Click the trash icon on any layer

## API Endpoints

- `GET /api/overlays` - Get all overlays
- `GET /api/overlays/:id` - Get overlay by ID
- `POST /api/overlays` - Create new overlay
- `PUT /api/overlays/:id` - Update overlay
- `DELETE /api/overlays/:id` - Delete overlay
- `GET /api/health` - Health check

## Project Structure

```
livesitter-assignment/
├── backend/
│   ├── models/         # MongoDB models
│   ├── routes/         # API routes
│   ├── app.py          # Flask application
│   ├── config.py       # Configuration
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── hooks/      # Custom hooks
│   │   ├── pages/      # Page components
│   │   └── types/      # TypeScript types
│   ├── package.json
│   └── vite.config.ts
└── .gitignore
```

## Development

- **Frontend linting**: `npm run lint`
- **Frontend build**: `npm run build`
- **Backend seed data**: `python seed_db.py`

## License
