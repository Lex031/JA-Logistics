from servoController import M5Unit8Servos
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

AllServoChannels = [0, 1, 2, 3, 4]
Controller = M5Unit8Servos(bus=1, address=0x25)

for servo in AllServoChannels:
    Controller.SetServoMode(servo)
    print(f"Initialised servo {servo}")

SERVO_ANGLES = {
    0: 45,
    1: 135
}

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/switch', methods=['POST'])
def set_switch():
    data = request.get_json()
    switch_id = int(data.get('switch_id'))
    state = int(data.get('state'))

    channel = switch_id - 1
    angle = SERVO_ANGLES[state]

    Controller.SetAngle(channel, angle)
    print(f"SW{switch_id} (channel {channel}) -> state {state} ({angle}°)")

    return jsonify({"status": "ok", "switch_id": switch_id, "state": state})

if __name__ == '__main__':
    print("Start server")
    app.run(debug=True, use_reloader=False, port=5050)