from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from db import db, cursor
import os

import cloudinary
import cloudinary.uploader

cloudinary.config(
    cloud_name="your_cloud_name",
    api_key="779517598776487",
    api_secret="**********"
)

app = Flask(__name__, static_folder='.', static_url_path='')
CORS(app)


# ===========================
# HOME PAGE
# ===========================
@app.route('/')
def index():
    return send_from_directory(os.getcwd(), 'index.html')

@app.route('/admin')
def admin():
    return send_from_directory(os.getcwd(), 'admin.html')


# ===========================
# CHECKOUT API
# ===========================
@app.route('/api/checkout', methods=['POST'])
def checkout():
    try:
        data = request.get_json()

        if not data:
            return jsonify({
                "success": False,
                "message": "No data received!"
            }), 400

        items = data.get("items", [])
        final_total = data.get("finalTotal", "0.00")
        payment_status = data.get("paymentStatus", "Pending")

        print("\n======================================")
        print("NEW ORDER")
        print("======================================")
        print("Total :", final_total)
        print("Payment :", payment_status)

        print("\nProducts")

        for i, item in enumerate(items, 1):
            print(f"{i}. {item['name']} - ₹{item['price']}")

        print("======================================\n")

        return jsonify({
            "success": True,
            "message": "Order Saved Successfully"
        })

    except Exception as e:
        print(e)

        return jsonify({
            "success": False,
            "message": "Server Error"
        }),500


# ===========================
# GET ALL PRODUCTS
# ===========================
@app.route('/products', methods=['GET'])
def get_products():

    cursor.execute("SELECT * FROM products")

    products = cursor.fetchall()

    return jsonify(products)


# ===========================
# ADD PRODUCT
# ===========================
@app.route('/products', methods=['POST'])
def add_product():

    data = request.get_json()

    sql = """
    INSERT INTO products
    (name,price,category,quantity,image)
    VALUES(%s,%s,%s,%s,%s)
    """

    values = (
        data["name"],
        data["price"],
        data["category"],
        data["quantity"],
        data["image"]
    )

    cursor.execute(sql, values)
    db.commit()

    return jsonify({
        "success": True,
        "message": "Product Added Successfully"
    })


# ===========================
# UPDATE PRODUCT
# ===========================
@app.route('/products/<int:id>', methods=['PUT'])
def update_product(id):

    data = request.get_json()

    sql = """
    UPDATE products
    SET
        name=%s,
        price=%s,
        category=%s,
        quantity=%s,
        image=%s
    WHERE id=%s
    """

    values = (
        data["name"],
        data["price"],
        data["category"],
        data["quantity"],
        data["image"],
        id
    )

    cursor.execute(sql, values)
    db.commit()

    return jsonify({
        "success": True,
        "message": "Product Updated Successfully"
    })


# ===========================
# DELETE PRODUCT
# ===========================
@app.route('/products/<int:id>', methods=['DELETE'])
def delete_product(id):

    cursor.execute(
        "DELETE FROM products WHERE id=%s",
        (id,)
    )

    db.commit()

    return jsonify({
        "success": True,
        "message": "Product Deleted Successfully"
    })


# ===========================
# START SERVER
# ===========================
if __name__ == '__main__':
    app.run(port=5000, debug=True)