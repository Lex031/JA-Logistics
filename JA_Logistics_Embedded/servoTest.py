import time
from servoController import M5Unit8Servos  # adjust import path if needed

controller = M5Unit8Servos(bus=1, address=0x25)
channels = [0, 1, 2, 3, 4]

servo = 2
angle = 100

controller.SetServoMode(servo)
controller.SetAngle(servo, angle)
