# Quick Start Guide

Get the RTSP Livestream Overlay Editor running in 5 minutes!

## Prerequisites Check

```bash
# Check Node.js (need v16+)
node --version

# Check Python (need v3.8+)
python --version

# Check MongoDB (should be running)
# On Windows: Check Services for "MongoDB"
# On Mac/Linux:
sudo systemctl status mongod
```

## 🚀 Quick Start

### Step 1: Clone & Navigate

```bash
cd s:\internship\assignments\livesitter-assignment
```

### Step 2: Start Backend (Terminal 1)

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
python app.py
```

**Expected output:**

```
✓ Connected to MongoDB: rtsp_overlay
🚀 Starting RTSP Overlay API server...
   URL: http://localhost:5000
   Debug: True
```

### Step 3: Start Frontend (Terminal 2)

```bash
cd frontend
npm install
npm run dev
```

**Expected output:**

```
VITE ready in XXX ms
➜  Local:   http://localhost:5173/
```

### Step 4: Open Browser

Navigate to: `http://localhost:5173`

---

## ✨ First Time Usage

1. A demo stream will load automatically
2. Click **"Add New Overlay"** in the sidebar
3. Type some text and click **"Add Text Layer"**
4. Drag the overlay around on the video!
5. Click on a layer → Edit properties → Click "Save Changes"

---

## 🔧 Troubleshooting

### MongoDB Connection Error

```
✗ Failed to connect to MongoDB
```

**Solution:**

- Start MongoDB service
- Windows: `net start MongoDB`
- Mac/Linux: `sudo systemctl start mongod`

### Port Already in Use

```
Address already in use
```

**Solution:**

- Backend (5000): Change in `backend/config.py`
- Frontend (5173): Change in `frontend/vite.config.ts`

### Video Won't Play

```
Failed to load stream
```

**Solution:**

- Ensure the HLS URL is valid and accessible
- Check browser console for CORS errors
- Try the demo stream: `https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8`

---

## 📝 Seed Data (Optional)

Add sample overlays to test with:

```bash
cd backend
python seed_db.py
```

---

## 🎯 Key Features to Try

- ✅ Drag overlays to reposition
- ✅ Resize using corner handles
- ✅ Change text colors and background
- ✅ Adjust font size with slider
- ✅ Add images from URLs
- ✅ Delete layers with trash icon

---

## 🛑 Stop Services

**Backend:** `Ctrl + C` in backend terminal
**Frontend:** `Ctrl + C` in frontend terminal

---

## 📚 Next Steps

- Read [README.md](./README.md) for detailed documentation
- Check [CODE_IMPROVEMENTS.md](./CODE_IMPROVEMENTS.md) for technical details
- Explore the API at `http://localhost:5000/`

**Need help?** Check the browser console and backend terminal for error messages.
