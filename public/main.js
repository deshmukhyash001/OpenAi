import { generateItinerary } from "./ai.service.js";

let step = 1;

const tripData = {
  destination: "",
  tripType: "",
  startLocation: "",
  dates: { start: "", end: "" },
  duration: 5,
  preferences: { pace: "Balanced" }
};

function showStep(n) {
  document.querySelectorAll("[data-step]").forEach(s =>
    s.classList.add("hidden")
  );
  document.querySelector(`[data-step="${n}"]`)?.classList.remove("hidden");
  step = n;
}

showStep(step);

/* Step navigation */
document.querySelectorAll("[data-next]").forEach(btn => {
  btn.onclick = () => {
    if (!validate(step)) return;
    showStep(step + 1);
  };
});

/* Destination */
document.getElementById("destination").oninput = e => {
  tripData.destination = e.target.value;
};

/* Trip type */
document.querySelectorAll("[data-type]").forEach(btn => {
  btn.onclick = () => {
    document
      .querySelectorAll("[data-type]")
      .forEach(b => b.classList.remove("active-card"));
    btn.classList.add("active-card");
    tripData.tripType = btn.dataset.type;
    showStep(step + 1);
  };
});

/* Details */
document.getElementById("start-location").oninput =
  e => (tripData.startLocation = e.target.value);

document.getElementById("start-date").onchange =
  e => (tripData.dates.start = e.target.value);

document.getElementById("end-date").onchange =
  e => (tripData.dates.end = e.target.value);

/* Duration */
document.getElementById("days").oninput =
  e => (tripData.duration = Number(e.target.value));

/* Generate */
document.getElementById("generate").onclick = async () => {
  const btn = document.getElementById("generate");
  btn.innerText = "Generating AI Plan...";
  btn.disabled = true;

  try {
    const itinerary = await generateItinerary(tripData);
    sessionStorage.setItem("aiItinerary", JSON.stringify(itinerary));
    location.href = "itinerary.html";
  } catch (e) {
    alert("AI generation failed");
    btn.disabled = false;
    btn.innerText = "GENERATE AI ITINERARY ⚡";
  }
};

function validate(step) {
  if (step === 1 && !tripData.destination) return false;
  if (step === 2 && !tripData.tripType) return false;
  return true;
}
