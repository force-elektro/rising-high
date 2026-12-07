// Add countdown to the text with a "countdownText" ID
$(document).ready(function() {
        const startCountdown = () => {
        // Target: May 15, 2027, 13:30:00 Amsterdam (UTC+2)
        const countTo = new Date("2027-05-15T13:30:00+02:00").getTime();
        const el = document.getElementById("countdownText");
    
        const update = () => {
        const diff = countTo - Date.now();
    
        if (diff < 0) {
          el.innerText = "Time's up!";
          return;
        }
    
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);
    
        // padStart(2, "0") adds a leading zero (e.g., "05m" instead of "5m")
        el.innerText = `${d}d ${h.toString().padStart(2, "0")}h ${m.toString().padStart(2, "0")}m ${s.toString().padStart(2, "0")}s`;
      };
    
      update(); // Run immediately so the user doesn't see "Countdown" for 1 second
      setInterval(update, 1000);
    };

startCountdown();
});
        