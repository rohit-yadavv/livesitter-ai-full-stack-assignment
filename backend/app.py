from flask import Flask, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from config import Config
from routes.overlays import create_overlay_routes

def create_app():
    app = Flask(__name__)
    
    CORS(app, resources={
        r"/api/*": {
            "origins": ["http://localhost:5173"],
            "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
            "allow_headers": ["Content-Type", "Authorization"]
        }
    })
    
    try:
        client = MongoClient(Config.MONGO_URI)
        db = client[Config.DATABASE_NAME]
        client.admin.command('ping')
        print(f"✓ Connected to MongoDB: {Config.DATABASE_NAME}")
    except Exception as e:
        print(f"✗ Failed to connect to MongoDB: {e}")
        raise e
    
    overlay_routes = create_overlay_routes(db)
    app.register_blueprint(overlay_routes)
    
    @app.route('/api/health', methods=['GET'])
    def health_check():
        return jsonify({
            'status': 'healthy',
            'database': 'connected'
        }), 200
    
    @app.route('/', methods=['GET'])
    def root():
        return jsonify({
            'name': 'RTSP Livestream Overlay API',
            'version': '1.0.0',
            'endpoints': {
                'GET /api/health': 'Health check',
                'GET /api/overlays': 'Get all overlays',
                'GET /api/overlays/:id': 'Get overlay by ID',
                'POST /api/overlays': 'Create new overlay',
                'PUT /api/overlays/:id': 'Update overlay',
                'DELETE /api/overlays/:id': 'Delete overlay'
            }
        }), 200
    
    return app

if __name__ == '__main__':
    app = create_app()
    print(f"\n Starting RTSP Overlay API server...")
    print(f"   URL: http://{Config.HOST}:{Config.PORT}")
    app.run(
        host=Config.HOST,
        port=Config.PORT,
    )
