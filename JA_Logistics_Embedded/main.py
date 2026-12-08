from pathlib import Path
import json
from flask import Flask, render_template, request, jsonify
from servoController import M5Unit8Servos

app = Flask(__name__)
Controller = M5Unit8Servos(bus=1, address=0x25)

CONFIG_PATH = Path(__file__).with_name("servoAngles.json")

STATE_TO_KEY = {
    0: "STRAIGHT_ANGLE",
    1: "DIVERGING_ANGLE",
}


def load_servos(path: Path) -> dict[int, dict[str, int]]:
    with path.open("r", encoding="utf-8") as file:
        raw_data = json.load(file)
    return {int(item["ID"]): item for item in raw_data["SERVOS"]}


servos_by_id = load_servos(CONFIG_PATH)

for servo_id in servos_by_id:
    Controller.SetServoMode(servo_id)
    print(f"Initialised servo {servo_id}")


def get_servo_angle(servo_id: int, state: int) -> int:
    if servo_id not in servos_by_id:
        raise KeyError(f"Unknown servo ID: {servo_id}")
    if state not in STATE_TO_KEY:
        raise ValueError(f"Unknown state: {state} (expected 0 or 1)")
    angle_key = STATE_TO_KEY[state]
    return int(servos_by_id[servo_id][angle_key])


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/switch", methods=["POST"])
def set_switch():
    payload = request.get_json(silent=True) or {}
    try:
        switch_id = int(payload["switch_id"])
        state = int(payload["state"])
        servo_id = switch_id - 1  # Maps UI SW1..SW5 -> JSON ID 0..4
        angle = get_servo_angle(servo_id, state)
    except (KeyError, TypeError, ValueError) as exc:
        return jsonify({"status": "error", "message": str(exc)}), 400

    Controller.SetAngle(servo_id, angle)
    state_name = "STRAIGHT" if state == 0 else "DIVERGING"
    print(f"SW{switch_id} (servo {servo_id}) -> {state_name} ({angle}°)")

    return jsonify({
        "status": "ok",
        "switch_id": switch_id,
        "servo_id": servo_id,
        "state": state,
        "angle": angle,
    })


if __name__ == "__main__":
    print("Start server")
    app.run(debug=True, use_reloader=False, port=5050)
