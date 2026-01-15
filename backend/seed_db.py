from pymongo import MongoClient
from config import Config

def seed_database():
    try:
        # Connect to MongoDB
        print(f"Connecting to {Config.MONGO_URI}...")
        client = MongoClient(Config.MONGO_URI)
        
        # Access database
        db = client[Config.DATABASE_NAME]
        
        # Check if collection exists and has data
        if 'overlays' in db.list_collection_names() and db.overlays.count_documents({}) > 0:
            print(f"Database '{Config.DATABASE_NAME}' already exists and contains data.")
            return

        # Create sample overlay
        sample_overlay = {
            "type": "text",
            "content": "Welcome to RTSP Overlay",
            "position": {"x": 50, "y": 50},
            "size": {"width": 200, "height": 50},
            "style": {
                "color": "#ffffff",
                "fontSize": "24px",
                "backgroundColor": "rgba(0,0,0,0.5)",
                "padding": "10px"
            }
        }

        # Insert into collection
        result = db.overlays.insert_one(sample_overlay)
        print(f"Successfully created database '{Config.DATABASE_NAME}'")
        print(f"Inserted sample overlay with ID: {result.inserted_id}")
        print("Refresh MongoDB Compass to see the new database.")

    except Exception as e:
        print(f"Error seeding database: {e}")

if __name__ == "__main__":
    seed_database()
