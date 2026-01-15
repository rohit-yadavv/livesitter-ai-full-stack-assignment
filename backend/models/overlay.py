from datetime import datetime
from bson import ObjectId

class OverlayModel:
    """Overlay data model and MongoDB operations"""
    
    def __init__(self, db):
        self.collection = db['overlays']
    
    def _serialize(self, overlay):
        """Convert MongoDB document to JSON-serializable dict"""
        if overlay is None:
            return None
        return {
            'id': str(overlay['_id']),
            'type': overlay.get('type', 'text'),
            'content': overlay.get('content', ''),
            'position': overlay.get('position', {'x': 0, 'y': 0}),
            'size': overlay.get('size', {'width': 200, 'height': 100}),
            'style': overlay.get('style', {}),
            'createdAt': overlay.get('createdAt', datetime.utcnow()).isoformat(),
            'updatedAt': overlay.get('updatedAt', datetime.utcnow()).isoformat()
        }
    
    def get_all(self):
        """Get all overlays"""
        overlays = self.collection.find()
        return [self._serialize(o) for o in overlays]
    
    def get_by_id(self, overlay_id):
        """Get overlay by ID"""
        try:
            overlay = self.collection.find_one({'_id': ObjectId(overlay_id)})
            return self._serialize(overlay)
        except:
            return None
    
    def create(self, data):
        """Create a new overlay"""
        now = datetime.utcnow()
        overlay = {
            'type': data.get('type', 'text'),
            'content': data.get('content', ''),
            'position': data.get('position', {'x': 0, 'y': 0}),
            'size': data.get('size', {'width': 200, 'height': 100}),
            'style': data.get('style', {}),
            'createdAt': now,
            'updatedAt': now
        }
        result = self.collection.insert_one(overlay)
        overlay['_id'] = result.inserted_id
        return self._serialize(overlay)
    
    def update(self, overlay_id, data):
        """Update an existing overlay"""
        try:
            update_data = {
                'updatedAt': datetime.utcnow()
            }
            
            # Only update fields that are provided
            allowed_fields = ['type', 'content', 'position', 'size', 'style']
            for field in allowed_fields:
                if field in data:
                    update_data[field] = data[field]
            
            result = self.collection.find_one_and_update(
                {'_id': ObjectId(overlay_id)},
                {'$set': update_data},
                return_document=True
            )
            return self._serialize(result)
        except:
            return None
    
    def delete(self, overlay_id):
        """Delete an overlay"""
        try:
            result = self.collection.delete_one({'_id': ObjectId(overlay_id)})
            return result.deleted_count > 0
        except:
            return False
