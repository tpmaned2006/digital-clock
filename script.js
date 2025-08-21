let alarmTime = null;

// Update clock every second
function updateClock() {
  const now = new Date();

  // Version 1 style → HH:MM:SS with zero padding
  const hrs = String(now.getHours()).padStart(2, '0');
  const mins = String(now.getMinutes()).padStart(2, '0');
  const secs = String(now.getSeconds()).padStart(2, '0');
  const formattedTime = ${hrs}:${mins}:${secs};

  // Version 2 style → Localized time string
  const localTime = now.toLocaleTimeString();

  // Show both formats (choose one or both)
  document.getElementById("clock").innerText = formattedTime; 
  // If you want local format instead, replace with: localTime

  // Check alarm
  if (alarmTime && ${hrs}:${mins} === alarmTime) {
    alert("⏰ Alarm Ringing!");
    alarmTime = null;
    document.getElementById("alarmStatus").innerText = "Alarm finished!";
  }
}

// Set alarm from input
function setAlarm() {
  const input = document.getElementById("alarmTime") 
    ? document.getElementById("alarmTime").value 
    : null;

  if (input) {
    alarmTime = input;
    document.getElementById("alarmStatus").innerText = Alarm set for ${alarmTime};
  } else {
    // Version 2’s fallback alert
    alert("Alarm is set!");
  }
}

// Start clock updates
setInterval(updateClock, 1000);
updateClock(); // run immediately