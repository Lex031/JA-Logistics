# JA-Logistics — Embedded

Embedded/hardware control for the JA-Logistics model railway project. A Flask web app drives M5Stack 8-servo units for turnout (switch) control, and a Web Bluetooth frontend communicates with a Pybricks-powered LEGO hub (train).

## Hardware

* **M5Stack 8-Servo Unit:** I2C bus 1, address `0x25`
* **LEGO Hub:** Running Pybricks firmware (Web Bluetooth, GATT service `c5f50001-…`)
* **Host:** Device capable of running Flask (e.g., Raspberry Pi) connected to the servo unit

## Project Structure

```text
JA_Logistics_Embedded/
├── main.py              # Flask server (port 5050), /switch POST endpoint
├── servoController.py   # M5Unit8Servos I2C driver
├── servoTest.py         # Standalone single-servo test script
└── static/js/
    ├── app.js           # UI logic; toggleSwitch() POSTs to /switch
    └── bluetooth.js     # Web Bluetooth client (Pybricks GATT), POS: zone updates
```

## Setup

1. Install the required Python dependencies:
   
```bash
   pip install flask smbus2   # or smbus, depending on platform
   
```

2. Start the Flask server:
   
```bash
   python JA_Logistics_Embedded/main.py
   
```

3. Open `http://<host>:5050` in a browser that supports Web Bluetooth (Chrome or Edge) to connect to the train hub.

## API

### `POST /switch`

Moves a turnout servo to the specified state.

**Request Body:**

```json
{
  "id": 0,
  "state": 1
}
```

| Parameter | Type | Description |
| :--- | :--- | :--- |
| `id` | `integer` | The turnout servo ID |
| `state` | `integer` | Target state (`0` or `1`) |

> **Note:** Servo angles are mapped in `main.py` via `SERVO_ANGLES = {0: 10, 1: 60}`.

## Bluetooth Protocol

* **Commands:** Sent to the hub over the Pybricks GATT characteristic.
* **Telemetry:** The hub reports its position using `POS:` messages, which the frontend uses for zone updates and status LED color changes.
