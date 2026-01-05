/* Floating Emojis */
const emojiLayer = document.querySelector(".emoji-layer");
const emojis = ["💖","💕","🌹","🥰","🎂","🎁","🌹","🦋"];

setInterval(() => {
  const e = document.createElement("span");
  e.innerText = emojis[Math.floor(Math.random() * emojis.length)];
  e.style.left = Math.random() * 100 + "vw";
  e.style.fontSize = Math.random() * 24 + 16 + "px";
  e.style.position = "fixed";
  e.style.bottom = "-50px";
  e.style.animation = "floatUp 8s linear forwards";
  emojiLayer.appendChild(e);

  setTimeout(() => e.remove(), 8000);
}, 500);

const style = document.createElement("style");
style.innerHTML = `
@keyframes floatUp {
  to { transform: translateY(-120vh); opacity: 0; }
}`;
document.head.appendChild(style);

/* Image Modal */
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".gallery img").forEach(img => {
  img.onclick = () => {
    modal.style.display = "flex";
    modalImg.src = img.src;
  };
});

closeBtn.onclick = () => modal.style.display = "none";
modal.onclick = () => modal.style.display = "none";



