from flask import Blueprint, request, jsonify
from models.overlay import OverlayModel

def create_overlay_routes(db):
    """Create overlay routes blueprint"""
    
    overlay_bp = Blueprint('overlays', __name__)
    overlay_model = OverlayModel(db)
    
    @overlay_bp.route('/api/overlays', methods=['GET'])
    def get_overlays():
        """
        GET /api/overlays
        Get all overlays
        
        Response: 
        [
            {
                "id": "string",
                "type": "text" | "image",
                "content": "string",
                "position": {"x": number, "y": number},
                "size": {"width": number, "height": number},
                "style": {...},
                "createdAt": "ISO date string",
                "updatedAt": "ISO date string"
            }
        ]
        """
        overlays = overlay_model.get_all()
        return jsonify(overlays), 200
    
    @overlay_bp.route('/api/overlays/<overlay_id>', methods=['GET'])
    def get_overlay(overlay_id):
        """
        GET /api/overlays/:id
        Get a single overlay by ID
        """
        overlay = overlay_model.get_by_id(overlay_id)
        if overlay is None:
            return jsonify({'error': 'Overlay not found'}), 404
        return jsonify(overlay), 200
    
    @overlay_bp.route('/api/overlays', methods=['POST'])
    def create_overlay():
        """
        POST /api/overlays
        Create a new overlay
        
        Request Body:
        {
            "type": "text" | "image",
            "content": "string (text or image URL)",
            "position": {"x": number, "y": number},
            "size": {"width": number, "height": number},
            "style": {...} (optional)
        }
        """
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'Request body is required'}), 400
        
        if 'type' not in data:
            return jsonify({'error': 'Overlay type is required'}), 400
        
        if data['type'] not in ['text', 'image']:
            return jsonify({'error': 'Type must be "text" or "image"'}), 400
        
        if 'content' not in data or not data['content']:
            return jsonify({'error': 'Content is required'}), 400
        
        overlay = overlay_model.create(data)
        return jsonify(overlay), 201
    
    @overlay_bp.route('/api/overlays/<overlay_id>', methods=['PUT'])
    def update_overlay(overlay_id):
        """
        PUT /api/overlays/:id
        Update an existing overlay
        
        Request Body (all fields optional):
        {
            "type": "text" | "image",
            "content": "string",
            "position": {"x": number, "y": number},
            "size": {"width": number, "height": number},
            "style": {...}
        }
        """
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'Request body is required'}), 400
        
        if 'type' in data and data['type'] not in ['text', 'image']:
            return jsonify({'error': 'Type must be "text" or "image"'}), 400
        
        overlay = overlay_model.update(overlay_id, data)
        if overlay is None:
            return jsonify({'error': 'Overlay not found'}), 404
        
        return jsonify(overlay), 200
    
    @overlay_bp.route('/api/overlays/<overlay_id>', methods=['DELETE'])
    def delete_overlay(overlay_id):
        """
        DELETE /api/overlays/:id
        Delete an overlay
        """
        success = overlay_model.delete(overlay_id)
        if not success:
            return jsonify({'error': 'Overlay not found'}), 404
        
        return jsonify({'message': 'Overlay deleted successfully'}), 200
    
    return overlay_bp
