from flask import Flask, request, jsonify
from flask_bcrypt import Bcrypt
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app)
bcrypt = Bcrypt(app)

@app.route("/")
def home():
    return "Medical Inventory Backend Running ✅"

# Database connection
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="Harsh@2006",
    database="medical_inventory"
)

cursor = db.cursor(dictionary=True)

# ------------------------------
# 0️⃣ CREATE USER (HASHED PASSWORD)
# ------------------------------
@app.route('/api/create-user', methods=['POST'])
def create_user():
    data = request.json

    username = data.get("username")
    password = data.get("password")
    role = data.get("role")

    # 🔐 HASH PASSWORD HERE
    hashed_password = bcrypt.generate_password_hash(password).decode('utf-8')

    query = "INSERT INTO users (username, password, role) VALUES (%s, %s, %s)"
    cursor.execute(query, (username, hashed_password, role))
    db.commit()

    return jsonify({"message": "User created successfully"})


# ------------------------------
# 1️⃣ LOGIN API (NO CHANGE NEEDED)
# ------------------------------
@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    username = data.get("username")
    password = data.get("password")

    query = "SELECT * FROM users WHERE username=%s"
    cursor.execute(query, (username,))
    user = cursor.fetchone()

    # 🔐 CHECK HASHED PASSWORD
    if user and bcrypt.check_password_hash(user["password"], password):
        return jsonify({
            "message": "Login successful",
            "role": user["role"]
        })
    else:
        return jsonify({"message": "Invalid credentials"}), 401


# ------------------------------
# 2️⃣ GET ALL MEDICINES
# ------------------------------
@app.route('/api/medicines', methods=['GET'])
def get_medicines():
    cursor.execute("SELECT * FROM medicines")
    medicines = cursor.fetchall()
    return jsonify(medicines)


# ------------------------------
# 3️⃣ ADD NEW MEDICINE
# ------------------------------
@app.route('/api/medicines', methods=['POST'])
def add_medicine():
    data = request.json

    query = """
        INSERT INTO medicines (name, batch_no, expiry_date, price, quantity, supplier_id)
        VALUES (%s, %s, %s, %s, %s, %s)
    """

    values = (
        data["name"],
        data["batch_no"],
        data["expiry_date"],
        data["price"],
        data["quantity"],
        data.get("supplier_id")
    )

    cursor.execute(query, values)
    db.commit()

    return jsonify({"message": "Medicine added successfully"})


# ------------------------------
# 4️⃣ UPDATE MEDICINE
# ------------------------------
@app.route('/api/medicines/<int:id>', methods=['PUT'])
def update_medicine(id):
    data = request.json

    query = """
        UPDATE medicines
        SET name=%s, batch_no=%s, expiry_date=%s, price=%s, quantity=%s, supplier_id=%s
        WHERE id=%s
    """

    values = (
        data["name"],
        data["batch_no"],
        data["expiry_date"],
        data["price"],
        data["quantity"],
        data.get("supplier_id"),
        id
    )

    cursor.execute(query, values)
    db.commit()

    return jsonify({"message": "Medicine updated successfully"})


# ------------------------------
# 5️⃣ DELETE MEDICINE
# ------------------------------
@app.route('/api/medicines/<int:id>', methods=['DELETE'])
def delete_medicine(id):
    query = "DELETE FROM medicines WHERE id=%s"
    cursor.execute(query, (id,))
    db.commit()

    return jsonify({"message": "Medicine deleted successfully"})

# ==============================
# SUPPLIER MANAGEMENT APIs
# ==============================

# ADD SUPPLIER
@app.route("/api/suppliers", methods=["POST"])
def add_supplier():
    data = request.json

    query = """
        INSERT INTO suppliers (supplier_name, contact_number, email, address)
        VALUES (%s, %s, %s, %s)
    """
    cursor.execute(query, (
        data["supplier_name"],
        data["contact_number"],
        data["email"],
        data["address"]
    ))
    db.commit()

    return jsonify({"message": "Supplier added successfully"})


# GET ALL SUPPLIERS
@app.route("/api/suppliers", methods=["GET"])
def get_suppliers():
    cursor.execute("SELECT * FROM suppliers")
    suppliers = cursor.fetchall()   # Already dictionary

    return jsonify(suppliers)


# DELETE SUPPLIER
@app.route("/api/suppliers/<int:id>", methods=["DELETE"])
def delete_supplier(id):
    cursor.execute("DELETE FROM suppliers WHERE id=%s", (id,))
    db.commit()

    return jsonify({"message": "Supplier deleted successfully"})

# ==============================
# BILLING API
# ==============================

@app.route("/api/bill", methods=["POST"])
def create_bill():
    data = request.json
    customer_name = data["customer_name"]
    items = data["items"]
    total_amount = data["total_amount"]

    # Insert bill
    cursor.execute(
        "INSERT INTO bills (customer_name, total_amount) VALUES (%s, %s)",
        (customer_name, total_amount)
    )
    db.commit()

    bill_id = cursor.lastrowid

    for item in items:
        medicine_id = item["medicine_id"]
        quantity = item["quantity"]
        price = item["price"]
        subtotal = item["subtotal"]

        # Insert bill item
        cursor.execute("""
            INSERT INTO bill_items (bill_id, medicine_id, quantity, price, subtotal)
            VALUES (%s, %s, %s, %s, %s)
        """, (bill_id, medicine_id, quantity, price, subtotal))

        # Reduce stock
        cursor.execute("""
            UPDATE medicines
            SET quantity = quantity - %s
            WHERE id = %s
        """, (quantity, medicine_id))

    db.commit()

    return jsonify({"message": "Bill created successfully"})


if __name__ == '__main__':
    app.run(debug=True)