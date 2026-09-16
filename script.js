const API_KEY = "YOUR_API_KEY_HERE";
const display = document.getElementById("affirmation");

// Arrow function on page load
window.addEventListener("DOMContentLoaded", async () => {
  await getAffirmation();
});

const getAffirmation = async () => {
  const prompt = "Give me a one-sentence positive affirmation";

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: prompt }
          ]
        }
      ]
    })
  });

  const data = await res.json();

  const text =
    data.candidates?.[0]?.content?.parts?.[0]?.text 
    || "Stay positive!";

  display.innerText = text;
};