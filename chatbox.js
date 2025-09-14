const API_KEY = "AIzaSyB7rGBk2PSEB7kb3JWQbfisKhGPul__oU8";
const MODEL = "gemini-1.5-flash";

async function sendMessage() {
  const inputField = document.getElementById("userInput");
  const message = inputField.value.trim();
  if (!message) return;

  const chatbox = document.getElementById("chatbox");
  chatbox.innerHTML += `<div class="user"><b>Bạn:</b> ${message}</div>`;
  inputField.value = "";

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: "Hãy trả lời bằng tiếng Việt: " + message }] }]
        })
      }
    );

    const data = await response.json();
    const botReply = data.candidates?.[0]?.content?.parts?.[0]?.text || "Xin lỗi, tôi không có câu trả lời.";

    chatbox.innerHTML += `<div class="bot"><b>Gemini:</b> ${botReply}</div>`;
    chatbox.scrollTop = chatbox.scrollHeight;
  } catch (error) {
    chatbox.innerHTML += `<div class="bot" style="color:red"><b>Lỗi:</b> ${error.message}</div>`;
  }
}

// Cho phép nhấn Enter để gửi
document.getElementById("userInput").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});
