const targetDate = new Date("Jan 1, 2027 00:00:00").getTime();
const eventDisplay = document.getElementById("event-timer");

function updateEventTimer() {
  const now = Date.now();
  const distance = targetDate - now;

  if (distance <= 0) {
    clearInterval(eventInterval);
    eventDisplay.textContent = "EXPIRED";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  eventDisplay.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

// Run immediately to avoid a 1-second initial delay
updateEventTimer();
const eventInterval = setInterval(updateEventTimer, 1000);
