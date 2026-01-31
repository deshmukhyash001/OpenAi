// let userSelections = {
//     destination: "",
//     country: "",
//     travelGroup: "",
//     startLocation: "",
//     startDate: "",
//     endDate: "",
//     email: "",
//     phone: "",
//     tripPace: "Balanced",
//     duration: "5",
//     status: "planning"
// };

// function transition(from, to, progress) {
//     // Hide all sections first to be safe
//     document.querySelectorAll('.section-container').forEach(s => s.classList.add("hidden"));
//     document.getElementById(`step-${to}-section`).classList.remove("hidden");
    
//     // Update Progress Bar
//     document.getElementById("progress-line").style.width = progress + "%";
    
//     // Update Nodes
//     for(let i = 1; i <= 5; i++) {
//         const node = document.getElementById(`step-${i}-node`);
//         if(i <= to) {
//             node.classList.add("bg-indigo-600", "border-indigo-400", "shadow-[0_0_15px_rgba(99,102,241,0.4)]");
//             node.querySelector('span').classList.replace("text-gray-500", "text-white");
//         }
//     }
// }

// function processStep1() {
//     const val = document.getElementById("destination-input").value;
//     if (!val) return alert("Please enter a destination");
//     userSelections.destination = val;
//     userSelections.country = document.getElementById("country-select").value;
//     transition(1, 2, 25);
// }

// function processStep2(type) {
//     userSelections.travelGroup = type;
//     transition(2, 3, 50);
// }

// function setPreference(pref) {
//     userSelections.tripPace = pref;
//     document.querySelectorAll(".pref-btn").forEach(b => 
//         b.classList.remove("border-indigo-500", "bg-white/10")
//     );
//     event.currentTarget.classList.add("border-indigo-500", "bg-white/10");
// }

// function processStep3Details() {
//     userSelections.startLocation = document.getElementById("start-location").value;
//     userSelections.startDate = document.getElementById("start-date").value;
//     userSelections.endDate = document.getElementById("end-date").value;
//     userSelections.email = document.getElementById("email").value;
//     userSelections.phone = document.getElementById("phone").value;

//     if (!userSelections.startLocation || !userSelections.startDate || !userSelections.email) {
//         return alert("Please fill in the required fields (Location, Date, Email)");
//     }
//     transition(3, 4, 75);
// }

// function updateDaysDisplay(val) {
//     document.getElementById("days-display").innerText = val + " Days";
//     userSelections.duration = val;
// }

// function processStep4() {
//     document.getElementById("rev-dest").innerText = `${userSelections.destination}, ${userSelections.country}`;
//     document.getElementById("rev-group").innerText = userSelections.travelGroup;
//     document.getElementById("rev-budget").innerText = userSelections.tripPace;
//     document.getElementById("rev-days").innerText = userSelections.duration + " Days";
//     transition(4, 5, 100);
// }

// async function finalGenerate() {
//     const btn = event.currentTarget;
//     btn.disabled = true;
//     btn.innerText = "Processing Logic...";
    
//     userSelections.status = "completed";
//     try {
//         const itinerary = await generateItinerary(userSelections);
//         sessionStorage.setItem("aiItinerary", JSON.stringify(itinerary));
//         window.location.href = "itinerary.html";
//     } catch (err) {
//         alert("Generation failed. Loading fallback plan.");
//         console.error(err);
//     }
// }