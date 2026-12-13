import mysql.connector

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="priyanshu@1234",
    database="grocery_store"
)

cursor = db.cursor(dictionary=True)