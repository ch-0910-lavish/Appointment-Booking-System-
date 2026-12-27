from flask import Flask, jsonify, render_template, request
from datetime import datetime
import json
import os

app = Flask(__name__)
DATA_FILE = "appointments.json"


def read_appointments():
    if not os.path.exists(DATA_FILE):
        return []
    with open(DATA_FILE, encoding="utf-8") as file:
        return json.load(file)


def write_appointments(appointments):
    with open(DATA_FILE, "w", encoding="utf-8") as file:
        json.dump(appointments, file, indent=2)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/appointments", methods=["GET"])
def get_appointments():
    return jsonify(read_appointments())


@app.route("/api/appointments", methods=["POST"])
def book_appointment():
    data = request.get_json()
    required = ["name", "phone", "service", "date", "time"]
    if not all(str(data.get(field, "")).strip() for field in required):
        return jsonify({"error": "Please fill in all fields."}), 400

    appointments = read_appointments()
    is_taken = any(a["date"] == data["date"] and a["time"] == data["time"] for a in appointments)
    if is_taken:
        return jsonify({"error": "This time slot is already booked. Choose another time."}), 409

    appointment = {
        "id": int(datetime.now().timestamp() * 1000),
        "name": data["name"].strip(),
        "phone": data["phone"].strip(),
        "service": data["service"].strip(),
        "date": data["date"],
        "time": data["time"],
    }
    appointments.append(appointment)
    write_appointments(appointments)
    return jsonify(appointment), 201


@app.route("/api/appointments/<int:appointment_id>", methods=["DELETE"])
def cancel_appointment(appointment_id):
    appointments = read_appointments()
    updated = [a for a in appointments if a["id"] != appointment_id]
    if len(updated) == len(appointments):
        return jsonify({"error": "Appointment not found."}), 404
    write_appointments(updated)
    return jsonify({"message": "Appointment cancelled."})


if __name__ == "__main__":
    app.run(debug=True)
