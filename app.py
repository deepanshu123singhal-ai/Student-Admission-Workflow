from flask import Flask, request, jsonify,render_template
import sqlite3

app = Flask(__name__)

# Database connection
def get_db_connection():
    conn = sqlite3.connect("admission.db")
    conn.row_factory = sqlite3.Row
    return conn


# Home API
@app.route('/')
def home():
    return render_template('index.html')


# Submit student application
@app.route('/apply', methods=['POST'])
def apply():
    data = request.get_json()

    if not data or not data.get("name") or not data.get("course"):
        return jsonify({"error": "Name and course are required"}), 400

    conn = get_db_connection()

    conn.execute(
        "INSERT INTO students (name, course) VALUES (?, ?)",
        (data["name"], data["course"])
    )

    conn.commit()
    conn.close()

    return jsonify({
        "message": "Application Submitted Successfully"
    }), 201


# Get all students
@app.route('/students', methods=['GET'])
def get_students():
    conn = get_db_connection()

    students = conn.execute(
        "SELECT * FROM students"
    ).fetchall()

    conn.close()

    return jsonify([dict(student) for student in students])


@app.route('/update/<int:student_id>', methods=['PUT'])
def update_status(student_id):
    conn = get_db_connection()

    data = request.get_json()
    new_status = data.get("status")

    if new_status not in ["Approved", "Rejected"]:
        conn.close()
        return jsonify({"error": "Invalid Status"}), 400

    result = conn.execute(
        "UPDATE students SET status = ? WHERE id = ?",
        (new_status, student_id)
    )

    conn.commit()

    if result.rowcount == 0:
        conn.close()
        return jsonify({"error": "Student Not Found"}), 404

    conn.close()

    return jsonify({
        "message": f"Application {new_status} Successfully"
    })

@app.route('/status/<int:student_id>', methods=['GET'])
def check_status(student_id):
    conn = get_db_connection()

    student = conn.execute(
        "SELECT * FROM students WHERE id = ?",
        (student_id,)
    ).fetchone()

    conn.close()

    if student is None:
        return jsonify({"error": "Student Not Found"}), 404

    return jsonify(dict(student))
if __name__ == '__main__':
    app.run(debug=True)