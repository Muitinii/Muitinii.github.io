#pragma region VEXcode Generated Robot Configuration
// Make sure all required headers are included.
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <math.h>
#include <string.h>
#include "vex.h"
using namespace vex;
// Brain should be defined by default
brain Brain;
// START IQ MACROS
#define waitUntil(condition)                                                               \
  do {                                                                                     \
    wait(5, msec);                                                                         \
  } while (!(condition))
#define repeat(iterations) \
  for (int iterator = 0; iterator < iterations; iterator++)
// END IQ MACROS
// Robot configuration code.
inertial BrainInertial = inertial();

// generating and setting random seed
void initializeRandomSeed() {
  wait(100, msec);
  double xAxis = BrainInertial.acceleration(xaxis) * 1000;
  double yAxis = BrainInertial.acceleration(yaxis) * 1000;
  double zAxis = BrainInertial.acceleration(zaxis) * 1000;
  // Combine these values into a single integer
  int seed = int(xAxis + yAxis + zAxis);
  // Set the seed
  srand(seed);
}

void vexcodeInit() {
  // Initializing random seed.
  initializeRandomSeed();
}

#pragma endregion VEXcode Generated Robot Configuration
//----------------------------------------------------------------------------
//
//          Module:        main.cpp
//          Author:        {author}
//       Created:        {date}
//       Description:    IQ project
//
//----------------------------------------------------------------------------
// Include the IQ Library
#include "iq_cpp.h"
#include <algorithm>
#include <iterator>
// Allows for easier use of the VEX Library
using namespace vex;
motor motor1(PORT6, bool(forward));
motor motor2(PORT5, bool(reverse));
motor zAxis(PORT2, bool(reverse));
motor claw(PORT1, bool(forward));
distance zDist(PORT9);
bumper clockTimer(PORT7);
touchled led(PORT8);
controller Controller;

void endTurn(bool &whiteTurn, bool &lastBumperPress) {
  bool bumperPress = clockTimer.pressing();
  // Only switch turns with new bumper press on white's turn
  if (bumperPress && !lastBumperPress && whiteTurn) {
    whiteTurn = false;
    led.on(red);
  }
  lastBumperPress = bumperPress;
}

bool updateTime(int &whiteTime, int &blackTime, bool whiteTurn, timer &chessTimer,
                int &previousTime) {
  int currentTime = (int)chessTimer.time(msec);
  //Calculates the time that has passed since the last update
  int elapsed = currentTime - previousTime;
  previousTime = currentTime;
  if (whiteTurn) {
    whiteTime -= elapsed;
    if (whiteTime <= 0) {
      whiteTime = 0;
      return true;
    }
  } else {
    blackTime -= elapsed;
    if (blackTime <= 0) {
      blackTime = 0;
      return true;
    }
  }
  return false;
}

//Home each horizontal motor using current
void homingSequence() {
  timer timer1;
  timer timer2;
  bool motor1Homed = false;
  bool motor2Homed = false;
  motor1.spin(reverse, 10, percent);
  while (!motor1Homed) {
    int current1 = motor1.current(amp) * 1000;
    if (current1 > 400) {
      if (timer1.time(msec) >= 1000) {
        motor1.setPosition(0, degrees);
        motor1.stop();
        motor1Homed = true;
      }
    } else {
      timer1.reset();
    }
    wait(20, msec);
  }
  motor2.spin(reverse, 10, percent);
  while (!motor2Homed) {
    int current2 = motor2.current(amp) * 1000;
    if (current2 > 400) {
      if (timer2.time(msec) >= 1000) {
        motor2.setPosition(0, degrees);
        motor2.stop();
        motor2Homed = true;
      }
    } else {
      timer2.reset();
    }
    wait(20, msec);
  }
}

//Set Z axis to zero position at a distance of 100mm
void calibrateZ() {
  double dist = zDist.objectDistance(mm);
  double error = fabs(dist - 100);
  while (error > 0.3) {
    dist = zDist.objectDistance(mm);
    error = fabs(dist - 100);
    if (dist > 100) {
      zAxis.spin(reverse, 10, percent);
    } else if (dist < 100) {
      zAxis.spin(forward, 10, percent);
    } else {
      zAxis.stop(brake);
    }
    wait(20, msec);
  }
  zAxis.stop(brake);
  zAxis.setPosition(0, degrees);
}

//Close the claw to find its zero position
void calibrateClaw() {
  timer timer1;
  bool clawHomed = false;
  claw.spin(forward, 10, percent);
  while (!clawHomed) {
    int current1 = claw.current(amp) * 1000;
    if (current1 > 300) {
      if (timer1.time(msec) >= 1000) {
        claw.stop();
        clawHomed = true;
      }
    } else {
      timer1.reset();
    }
    wait(20, msec);
  }
  claw.setPosition(0, degrees);
}

//Move to the target angle
bool moveX(double target) {
  double current = motor1.position(degrees);
  double delta = target - current;
  if (delta == 0)
    return true;
  motor1.spin(delta > 0 ? forward : reverse, 20, percent);
  timer moveTimer;
  moveTimer.clear();
  while (moveTimer.time(seconds) < 15 && !Brain.buttonLeft.pressing()) {
    current = motor1.position(degrees);
    if (fabs(target - current) < 2) {
      motor1.stop(brake);
      return true;
    }
    wait(20, msec);
  }
  motor1.stop(brake);
  return false;
}

//Use the same positioning logic for Y
bool moveY(double target) {
  double current = motor2.position(degrees);
  double delta = target - current;
  if (delta == 0)
    return true;
  motor2.spin(delta > 0 ? forward : reverse, 20, percent);
  timer moveTimer;
  moveTimer.clear();
  while (moveTimer.time(seconds) < 15 && !Brain.buttonLeft.pressing()) {
    current = motor2.position(degrees);
    if (fabs(target - current) < 2) {
      motor2.stop(brake);
      return true;
    }
    wait(20, msec);
  }
  motor2.stop(brake);
  return false;
}

void downZ() {
  zAxis.spin(reverse, 10, percent);
  while (fabs(zAxis.position(degrees)) < 130) {
  }
  zAxis.stop(brake);
  wait(20, msec);
}

//Lower the claw further for captured pieces
void releaseZ() {
  zAxis.spin(reverse, 10, percent);
  while (fabs(zAxis.position(degrees)) < 200) {
  }
  zAxis.stop(brake);
  wait(20, msec);
}

void upZ() {
  zAxis.spin(forward, 10, percent);
  while (fabs(zAxis.position(degrees)) > 1) {
  }
  zAxis.stop(brake);
  wait(20, msec);
}

void openClaw() {
  claw.spin(reverse, 10, percent);
  while (fabs(claw.position(degrees)) < 11) {
  }
  claw.stop(brake);
  wait(20, msec);
}

void closeClaw() {
  claw.spin(forward, 10, percent);
  while (claw.current(amp) * 1000 < 300) {
    wait(20, msec);
  }
  //Keep a small force on the piece when holding it, ensures grip
  claw.spin(forward, 2, percent);
}

void grab() {
  downZ();
  closeClaw();
  upZ();
}

void release() {
  downZ();
  openClaw();
  upZ();
}

bool moveXY(const int square[]) {
  bool xReached = moveX(square[0]);
  bool yReached = moveY(square[1]);
  if (xReached && yReached) {
    return true;
  }
  return false;
}

void captureSequence(const int square[], int &numCaptures, int firstX) {
  const int captureX = 170;
  numCaptures++;
  moveXY(square);
  grab();
  //Shifts the storage position by 80 degrees for each capture
  int capturePos[] = {firstX - numCaptures * 80, captureX};
  moveXY(capturePos);
  releaseZ();
  openClaw();
  upZ();
}

void robotMove(const int startSquare[], bool capture, const int endSquare[],
               int &numCaptures, int firstX, const int stationaryPos[]) {
  if (capture)
    captureSequence(endSquare, numCaptures, firstX);
  moveXY(startSquare);
  grab();
  moveXY(endSquare);
  release();
  moveXY(stationaryPos);
}

struct Input {
  int startX, startY, endX, endY;
  bool capture, confirmed;
};

Input getInput(bool allowConfirm) {
  static int startX = 7, startY = 7, deltaX = 0, deltaY = 0;
  static int startXSwipe = 0;
  static int startYSwipe = 0;
  static int endXSwipe = 0;
  static int endYSwipe = 0;
  static bool isCapture = false;
  static bool lastCapturePress = false;
  static bool lastConfirmPress = false;
  int leftHorizontal = -Controller.AxisA.position();
  int leftVertical = -Controller.AxisB.position();
  int rightHorizontal = -Controller.AxisD.position();
  int rightVertical = -Controller.AxisC.position();
  //Records swipe when joystick returns to center
  if (leftHorizontal >= 75) {
    startXSwipe = 1;
  } else if (leftHorizontal <= -75) {
    startXSwipe = -1;
  } else if (leftHorizontal >= -15 && leftHorizontal <= 15) {
    if (startX + startXSwipe >= 0 && startX + startXSwipe <= 7) {
      startX += startXSwipe;
    }
    startXSwipe = 0;
  }
  if (leftVertical >= 75) {
    startYSwipe = 1;
  } else if (leftVertical <= -75) {
    startYSwipe = -1;
  } else if (leftVertical >= -15 && leftVertical <= 15) {
    if (startY + startYSwipe >= 0 && startY + startYSwipe <= 7) {
      startY += startYSwipe;
    }
    startYSwipe = 0;
  }
  //Keep the ending square on the board when starting square changes
  if (startX + deltaX < 0)
    deltaX = -startX;
  if (startX + deltaX > 7)
    deltaX = 7 - startX;
  if (startY + deltaY < 0)
    deltaY = -startY;
  if (startY + deltaY > 7)
    deltaY = 7 - startY;
  if (rightHorizontal >= 75) {
    endXSwipe = 1;
  } else if (rightHorizontal <= -75) {
    endXSwipe = -1;
  } else if (rightHorizontal >= -15 && rightHorizontal <= 15) {
    if (startX + deltaX + endXSwipe >= 0 && startX + deltaX + endXSwipe <= 7) {
      deltaX += endXSwipe;
    }
    endXSwipe = 0;
  }
  if (rightVertical >= 75) {
    endYSwipe = 1;
  } else if (rightVertical <= -75) {
    endYSwipe = -1;
  } else if (rightVertical >= -15 && rightVertical <= 15) {
    if (startY + deltaY + endYSwipe >= 0 && startY + deltaY + endYSwipe <= 7) {
      deltaY += endYSwipe;
    }
    endYSwipe = 0;
  }
  bool capturePress = Controller.ButtonEUp.pressing();
  if (capturePress && !lastCapturePress) {
    isCapture = !isCapture;
  }
  lastCapturePress = capturePress;
  bool confirmPress = Controller.ButtonFUp.pressing();
  //Only confirm a press when allowed, and when two squares differ from each other
  bool confirmed =
      allowConfirm && confirmPress && !lastConfirmPress && (deltaX != 0 || deltaY != 0);
  lastConfirmPress = confirmPress;
  Input input;
  input.startX = startX;
  input.startY = startY;
  input.endX = startX + deltaX;
  input.endY = startY + deltaY;
  input.capture = isCapture;
  input.confirmed = confirmed;
  if (confirmed) {
    startX = 7;
    startY = 7;
    deltaX = 0;
    deltaY = 0;
    startXSwipe = 0;
    startYSwipe = 0;
    endXSwipe = 0;
    endYSwipe = 0;
    isCapture = false;
  }
  return input;
}

void displayTime(const Input &input, int whiteTime, int blackTime, bool gameOver,
                 bool motionFault = false) {
  Brain.Screen.clearScreen();
  Brain.Screen.setCursor(1, 1);
  if (motionFault) {
    Brain.Screen.print("Movement fault");
    return;
  }
  Brain.Screen.print("W:%d", (whiteTime + 999) / 1000);
  Brain.Screen.setCursor(1, 7);
  Brain.Screen.print("B:%d", (blackTime + 999) / 1000);
  Brain.Screen.setCursor(2, 1);
  if (gameOver) {
    if (whiteTime <= 0)
      Brain.Screen.print("Black wins");
    else if (blackTime <= 0)
      Brain.Screen.print("White wins");
    else
      Brain.Screen.print("Game ended");
    homingSequence();
    return;
  }
  Brain.Screen.print("%c", 'a' + input.startY);
  Brain.Screen.setCursor(2, 2);
  Brain.Screen.print("%d", input.startX + 1);
  Brain.Screen.setCursor(2, 3);
  Brain.Screen.print(input.capture ? "x" : "->");
  Brain.Screen.setCursor(2, input.capture ? 4 : 5);
  Brain.Screen.print("%c", 'a' + input.endY);
  Brain.Screen.setCursor(2, input.capture ? 5 : 6);
  Brain.Screen.print("%d", input.endX + 1);
  Brain.Screen.setCursor(3, 1);
  Brain.Screen.print("Capture: %s", input.capture ? "Yes" : "No");
  Brain.Screen.setCursor(4, 1);
  Brain.Screen.print("Confirm: %s", input.confirmed ? "Yes" : "No");
}

int main() {
  // Initializing Robot Configuration. DO NOT REMOVE!
  vexcodeInit();
  // Begin project code
  const int stationaryPos[] = {200, 200};
  //Store the calibrated motor angles for each X and Y file
  const int chessNum[] = {1050, 968, 895, 810, 732, 658, 582, 500};
  const int chessLetter[] = {920, 837, 750, 670, 585, 503, 420, 338};
  int numCaptures = 0;
  int whiteTime = 600000;
  int blackTime = 600000;
  bool whiteTurn = true;
  bool gameStarted = false;
  bool gameOver = false;
  bool lastBumperPress = false;
  bool motionFault = false;
  bool prevTimeChange = false;
  timer chessTimer;
  int previousTime = 0;
  int times[] = {60000, 180000, 300000, 600000};
  int timeIndex = 3;
  Input input = {7, 7, 7, 7, false, false};
  led.off();
  homingSequence();
  calibrateZ();
  calibrateClaw();
  openClaw();
  while (!gameStarted && !gameOver) {
    bool currTimeChange = Controller.ButtonLUp.pressing();
    if (currTimeChange && !prevTimeChange) {
      timeIndex = (timeIndex + 1) % 4;
      whiteTime = blackTime = times[timeIndex];
    }
    prevTimeChange = currTimeChange;
    if (Brain.buttonLeft.pressing()) {
      gameOver = true;
    } else if (clockTimer.pressing()) {
      gameStarted = true;
      whiteTurn = true;
      led.on(white);
      lastBumperPress = true;
      chessTimer.clear();
      previousTime = (int)chessTimer.time(msec);
    }
    if (!gameStarted && !gameOver) {
      input = getInput(false);
      displayTime(input, whiteTime, blackTime, gameOver);
      wait(20, msec);
    }
  }
  while (!gameOver) {
    gameOver = updateTime(whiteTime, blackTime, whiteTurn, chessTimer, previousTime);
    if (gameOver || Brain.buttonLeft.pressing()) {
      gameOver = true;
      break;
    }
    endTurn(whiteTurn, lastBumperPress);
    input = getInput(!whiteTurn);
    if (gameStarted && !whiteTurn && input.confirmed) {
      int startSquare[] = {chessNum[input.startX], chessLetter[input.startY]};
      int endSquare[] = {chessNum[input.endX], chessLetter[input.endY]};
      displayTime(input, whiteTime, blackTime, gameOver);
      gameOver = updateTime(whiteTime, blackTime, whiteTurn, chessTimer, previousTime);
      if (gameOver || Brain.buttonLeft.pressing()) {
        gameOver = true;
        break;
      }
      robotMove(startSquare, input.capture, endSquare, numCaptures, chessNum[0],
                stationaryPos);
      if (Brain.buttonLeft.pressing()) {
        gameOver = true;
      } else {
        whiteTurn = true;
        led.on(white);
      }
      //Update the timer reference below so movement time is not counted
      lastBumperPress = clockTimer.pressing();
      previousTime = (int)chessTimer.time(msec);
      input = {7, 7, 7, 7, false, false};
    } else {
      displayTime(input, whiteTime, blackTime, gameOver);
    }
    wait(20, msec);
  }
  led.off();
  if (gameStarted) {
    timer releaseTimer;
    releaseTimer.clear();
    while (Brain.buttonLeft.pressing() && releaseTimer.time(seconds) < 2) {
      wait(20, msec);
    }
    if (!Brain.buttonLeft.pressing()) {
      if (!moveX(stationaryPos[0]) || !moveY(stationaryPos[1]))
        motionFault = true;
    }
  }
  motor1.stop(brake);
  motor2.stop(brake);
  zAxis.stop(brake);
  claw.stop(brake);
  displayTime(input, whiteTime, blackTime, gameOver, motionFault);
  wait(3, seconds);
  Brain.programStop();
  return 0;
}
