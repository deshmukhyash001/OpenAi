export async function generateItinerary(tripData) {
  const response = await fetch("/api/generate-itinerary", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(tripData)
  });

  if (!response.ok) {
    throw new Error("Backend AI failed");
  }

  return await response.json();
}
