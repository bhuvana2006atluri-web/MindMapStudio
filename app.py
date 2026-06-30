from flask import Flask, send_from_directory,request,jsonify
from pymongo import MongoClient
uri ="mongodb+srv://bhuvana2006atluri_db_user:<db_password>@cluster0.ssw5lzb.mongodb.net/?appName=Cluster0"
client = MongoClient(uri)
print(client.list_database_names())
db = client["mindmap_db"]
collection = db["users"]

app = Flask(__name__)

@app.route('/')
def home():
    return send_from_directory('.', 'index.html')

@app.route('/<path:filename>')
def files(filename):
    return send_from_directory('.', filename)
@app.route('/login', methods=['POST'])
def login():
    data = request.json

    username = data.get("username")
    password = data.get("password")

    collection.insert_one({
        "username": username,
        "password": password
    })

    return jsonify({"message": "Login data saved successfully"})

if __name__ == '__main__':
    app.run(host="0.0.0.0", port=5000)