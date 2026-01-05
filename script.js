// 🔑 ตั้งค่า
const PASSWORD = "123"; // ← เปลี่ยนรหัสตรงนี้
const OPEN_TIME = new Date(""); // ← ตั้งเวลาเปิด

function checkPassword() {
  const now = new Date();
  if (now < OPEN_TIME) {
    document.getElementById("lockMsg").innerText =
      "⏰ ยังไม่ถึงเวลาเปิด!";
    return;
  }

  const pass = document.getElementById("password").value;
  if (pass === PASSWORD) {
    document.getElementById("lockScreen").style.display = "none";
    document.getElementById("mainContent").classList.remove("hidden");
    startEffects();
    generateQR();
  } else {
    document.getElementById("lockMsg").innerText = "❌ รหัสไม่ถูกต้อง";
  }
}

function playMusic() {
  document.getElementById("bgMusic").play();
}

// 🎁 เอฟเฟกต์หัวใจ
function startEffects() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    document.getElementById("effects").appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
  }, 300);
}

// 📱 QR Code (ใช้ลิงก์เว็บ)
function generateQR() {
  const url = window.location.href;
  document.getElementById("qrImg").src =
    "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" + encodeURIComponent(url);
}
