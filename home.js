// Gallery Password Access
function checkPassword() {
  const pwd = document.getElementById("galleryPassword").value;
  if (pwd === "1234245") {
    document.getElementById("galleryAccess").style.display = "none";
    document.getElementById("galleryContent").style.display = "block";
  } else {
    alert("Incorrect password");
  }
}

// Simple local chat
function sendMessage() {
  const input = document.getElementById("chatInput");
  const messages = document.getElementById("chatMessages");

  if (input.value.trim() !== "") {
    const newMessage = document.createElement("div");
    newMessage.textContent = input.value;
    messages.appendChild(newMessage);
    input.value = "";
    messages.scrollTop = messages.scrollHeight;
  }
}
