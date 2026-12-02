from servoController import M5Unit8Servos
from flask import Flask , render_template, request

app = Flask(__name__)

AllServoChannels = [0,1,2,3,4]
Controller = M5Unit8Servos(bus = 1, address = 0x25)

for servo in AllServoChannels:
    Controller.SetServoMode(servo)
    print(f"Initialised servo {servo}")

@app.route('/', methods=["GET", "POST"])
def home(): 
    currentServo = None
    currentPosition = None
    
    if request.method == "POST":
        currentServo = request.form.get("", "")
        currentPosition = request.form.get("", "")
    
    return render_template('index.html', currentPosition=currentPosition, currentServo=currentServo)

if __name__ == '__main__':
    print("Start server")
    app.run(debug=True, port=5050)
