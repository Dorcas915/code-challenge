// Speed Detector Program
// Checks if a driver's speed exceeds the speed limit
// and calculates demerit points

function speedDetector(speed) {
  const speedLimit = 70;            // Speed limit in km/h
  const kmPerDemeritPoint = 5;      // 1 point per 5 km/h above limit

  if (speed <= speedLimit) {
    console.log("Ok");
  } else {
    const points = Math.floor((speed - speedLimit) / kmPerDemeritPoint);

    if (points > 12) {
      console.log("License suspended");
    } else {
      console.log("Points:", points);
    }
  }
}

// Example runs
speedDetector(68);   // Ok
speedDetector(80);   // Points: 2
speedDetector(135);  // License suspended
