// =====================
// KHỞI TẠO BAN ĐẦU
// =====================
document.addEventListener("DOMContentLoaded", () => {
  console.log("✨ Script Loaded!");

  document.getElementById("yes-btn").addEventListener("click", () => rsvp("yes"));
  document.getElementById("no-btn").addEventListener("click", () => rsvp("no"));

  updateCountdown();
  setInterval(updateCountdown, 1000);

  initCustomCursor();
  initGlowCursor();
});

// ID Messenger/Facebook của bạn - THAY THẾ BẰNG ID THẬT CỦA BẠN
const MESSENGER_UID = "100052400689351"; // Đây là ID ví dụ, hãy thay bằng ID thật của bạn

// =====================
// CUSTOM CURSOR (MÓN ĂN)
// =====================
function initCustomCursor() {
  const cursor = document.querySelector('.custom-cursor');
  const cursorEmojis = ["🍜", "🍙", "🥟", "🍤", "🍢", "🍥", "🍲", "🍛"];
  let currentEmojiIndex = 0;
  
  // Thay đổi emoji mỗi 2 giây
  setInterval(() => {
    currentEmojiIndex = (currentEmojiIndex + 1) % cursorEmojis.length;
    cursor.textContent = cursorEmojis[currentEmojiIndex];
  }, 2000);
  
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });
  
  // Hiệu ứng khi click
  document.addEventListener('click', () => {
    cursor.style.transform = 'scale(0.8)';
    setTimeout(() => {
      cursor.style.transform = 'scale(1)';
    }, 100);
  });
}

// =====================
// RSVP + GỬI MESSENGER/FACEBOOK
// =====================
function rsvp(response) {
  const result = document.getElementById("rsvp-result");
  const socialLink = document.getElementById("social-link");

  let message = "";
  let platform = "messenger";

  if (response === "yes") {
    result.innerHTML =
      `<p style="color:#4caf50;"><i class="fas fa-party-horn"></i> Tuyệt vời! Hẹn gặp bạn tối nay tại Dookki Lotte Mart Quận 7 nhé! 🎉</p>`;
    
    message = "Tôi sẽ tham gia bữa tối tại Dookki Lotte Mart Quận 7 tối nay lúc 19:00! 🎉";
    
    createConfetti();
  } else {
    result.innerHTML =
      `<p style="color:#f44336;"><i class="fas fa-sad-tear"></i> Tiếc quá! Hẹn lần sau nhé 😢</p>`;
    
    message = "Xin lỗi, tôi không thể tham gia bữa tối tại Dookki Lotte Mart Quận 7 tối nay. Hẹn lần sau nhé! 😢";
    
    platform = "facebook";
  }

  socialLink.classList.remove("hidden");
  
  // Tạo URL cho Messenger hoặc Facebook
  if (platform === "messenger") {
    // Sử dụng URL Messenger chuẩn với tham số body
    const messengerUrl = `https://m.me/${MESSENGER_UID}?ref=rsvp_dookki`;
    document.getElementById("social-url").href = messengerUrl;
    document.querySelector(".social-btn i").className = "fab fa-facebook-messenger";
    document.querySelector(".social-btn").innerHTML = `<i class="fab fa-facebook-messenger"></i> Nhắn tin xác nhận qua Messenger`;
    
    // Lưu tin nhắn vào localStorage để sử dụng sau khi chuyển hướng
    localStorage.setItem('rsvpMessage', message);
  } else {
    // Sử dụng URL Facebook chuẩn
    const facebookUrl = `https://www.facebook.com/messages/t/${MESSENGER_UID}`;
    document.getElementById("social-url").href = facebookUrl;
    document.querySelector(".social-btn i").className = "fab fa-facebook";
    document.querySelector(".social-btn").innerHTML = `<i class="fab fa-facebook"></i> Gửi tin nhắn qua Facebook`;
    
    // Lưu tin nhắn vào localStorage
    localStorage.setItem('rsvpMessage', message);
  }

  result.scrollIntoView({ behavior: "smooth" });
}

// =====================
// CONFETTI EFFECT
// =====================
function createConfetti() {
  const container = document.querySelector(".container");

  for (let i = 0; i < 50; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "%";
    c.style.backgroundColor = getRandomColor();
    c.style.animationDelay = Math.random() * 2 + "s";

    container.appendChild(c);
    setTimeout(() => c.remove(), 5000);
  }
}

function getRandomColor() {
  const colors = ["#667eea", "#764ba2", "#f093fb", "#f5576c", "#4facfe", "#00f2fe"];
  return colors[Math.floor(Math.random() * colors.length)];
}

// =====================
// COUNTDOWN
// =====================
function updateCountdown() {
  const now = new Date();
  const target = new Date();
  target.setHours(19, 0, 0, 0);

  if (now > target) target.setDate(target.getDate() + 1);

  const diff = target - now;

  const h = Math.floor(diff / (1000 * 60 * 60));
  const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById("hours").textContent = h.toString().padStart(2, "0");
  document.getElementById("minutes").textContent = m.toString().padStart(2, "0");
  document.getElementById("seconds").textContent = s.toString().padStart(2, "0");
}

// =============================
// EFFECT 1: EMOJI MOUSE TRAIL
// =============================
const trailEmojis = ["🍜", "🍙", "🥟", "🍤", "🍢", "🍥"];

document.addEventListener("mousemove", (e) => {
  const t = document.createElement("div");
  t.className = "cursor-trail";
  t.textContent = trailEmojis[Math.floor(Math.random() * trailEmojis.length)];
  t.style.left = e.pageX + "px";
  t.style.top = e.pageY + "px";
  document.body.appendChild(t);

  setTimeout(() => t.remove(), 500);
});

// =============================
// EFFECT 2: GLOW CURSOR
// =============================
function initGlowCursor() {
  const glow = document.createElement("div");
  glow.className = "cursor-glow";
  document.body.appendChild(glow);

  document.addEventListener("mousemove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
  });
}

// =============================
// EFFECT 3: PARTICLE BURST
// =============================
document.addEventListener("click", (e) => {
  for (let i = 0; i < 12; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    p.style.left = e.pageX + "px";
    p.style.top = e.pageY + "px";

    const angle = Math.random() * 2 * Math.PI;
    const dist = 60 + Math.random() * 40;
    p.style.setProperty("--dx", Math.cos(angle) * dist + "px");
    p.style.setProperty("--dy", Math.sin(angle) * dist + "px");

    document.body.appendChild(p);
    setTimeout(() => p.remove(), 700);
  }
});

// =============================
// FALLING ICONS (Ăn uống rơi từ trời)
// =============================
const rainEmojis = ["🍜", "🍙", "🥟", "🍤", "🍢", "🍥", "🍲", "🍛", "🍗", "🍧"];

function createFallingIcon() {
  const icon = document.createElement("div");
  icon.className = "falling-icon";
  icon.textContent = rainEmojis[Math.floor(Math.random() * rainEmojis.length)];

  icon.style.left = Math.random() * 100 + "vw";
  icon.style.animationDuration = 3 + Math.random() * 4 + "s";

  icon.onclick = () => icon.remove();

  document.body.appendChild(icon);

  setTimeout(() => icon.remove(), 7000);
}

setInterval(createFallingIcon, 700);