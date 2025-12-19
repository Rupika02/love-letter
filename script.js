const envelope = document.getElementById("envelope");
const btnOpen = document.getElementById("open");
const btnReset = document.getElementById("reset");

btnOpen.addEventListener("click", () => {
  envelope.classList.add("open");
  envelope.classList.remove("close");
});

btnReset.addEventListener("click", () => {
  envelope.classList.add("close");
  envelope.classList.remove("open");
});

// Optional: click the envelope to toggle
envelope.addEventListener("click", () => {
  if (envelope.classList.contains("open")) {
    envelope.classList.add("close");
    envelope.classList.remove("open");
  } else {
    envelope.classList.add("open");
    envelope.classList.remove("close");
  }
});
