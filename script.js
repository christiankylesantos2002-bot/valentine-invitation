const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const retryBtn = document.getElementById("retryBtn");
const prankMessage = document.getElementById("prankMessage");
const returnBtn = document.getElementById("returnBtn");
const teddyOverlay = document.getElementById("teddyOverlay");
const container = document.querySelector(".container");

// --- NO button dodge setup inside container ---
const avoidDistance = 120; // cursor distance to trigger dodge
const maxDodge = 150;      // max distance from YES button

// Random teaser messages
const teaserMessages = [
  "HAHAHAHA BAWAL YAN BABY",
  "Di yan pwede",
  "Mag yes ka na po",
  "Pag nag yes ka kiss kita",
  "HAHAHAHA ang kulit ng baby ko",
  "'Di mo ba ako love huhu"
];

// Initial position beside YES inside container
function positionNoInitially() {
  noBtn.style.position = "absolute";
  noBtn.style.left = yesBtn.offsetLeft + yesBtn.offsetWidth + 20 + "px";
  noBtn.style.top = yesBtn.offsetTop + "px";
  noBtn.style.transition = "left 0.15s ease, top 0.15s ease, transform 0.15s ease";
}
positionNoInitially();

// --- Wiggle function ---
function wiggleNoButton() {
  let angle = 0;
  const wiggle = setInterval(() => {
    angle = angle === 0 ? 10 : -angle; // alternate between 10° and -10°
    noBtn.style.transform = `rotate(${angle}deg)`;
  }, 100);
  setTimeout(() => {
    clearInterval(wiggle);
    noBtn.style.transform = "rotate(0deg)";
  }, 400);
}

// --- Show temporary teaser text ---
function showTeaserText() {
  const text = document.createElement("div");
  text.className = "teaser";
  text.innerText = teaserMessages[Math.floor(Math.random() * teaserMessages.length)];

  // Position above NO button
  const rect = noBtn.getBoundingClientRect();
  text.style.position = "absolute";
  text.style.left = (noBtn.offsetLeft + noBtn.offsetWidth / 2) + "px";
  text.style.top = (noBtn.offsetTop - 30) + "px"; // above NO button
  text.style.transform = "translateX(-50%)";
  text.style.fontSize = "14px";
  text.style.color = "#ff69b4";
  text.style.fontWeight = "bold";
  text.style.pointerEvents = "none";
  container.appendChild(text);

  // Remove after 1 second
  setTimeout(() => text.remove(), 1000);
}

// Move NO only when hovered
noBtn.addEventListener("mouseenter", (e) => {
  const noRect = noBtn.getBoundingClientRect();

  // Vector away from cursor
  let dx = noRect.left + noRect.width/2 - e.clientX;
  let dy = noRect.top + noRect.height/2 - e.clientY;

  const distance = Math.hypot(dx, dy) || 1;
  dx = (dx / distance) * 80;  // horizontal dodge
  dy = (dy / distance) * 70;  // vertical dodge

  let newX = noBtn.offsetLeft + dx;
  let newY = noBtn.offsetTop + dy;

  // Limit to stay near YES button
  const offsetX = newX - yesBtn.offsetLeft;
  const offsetY = newY - yesBtn.offsetTop;
  const totalDistance = Math.hypot(offsetX, offsetY);
  if (totalDistance > maxDodge) {
    const ratio = maxDodge / totalDistance;
    newX = yesBtn.offsetLeft + offsetX * ratio;
    newY = yesBtn.offsetTop + offsetY * ratio;
  }

  // Keep inside container
  newX = Math.max(0, Math.min(container.clientWidth - noBtn.offsetWidth, newX));
  newY = Math.max(0, Math.min(container.clientHeight - noBtn.offsetHeight, newY));

  noBtn.style.left = newX + "px";
  noBtn.style.top = newY + "px";

  // Trigger wiggle
  wiggleNoButton();

  // Show temporary teaser
  showTeaserText();
});

// --- YES button click ---
yesBtn.addEventListener("click", () => {
  yesBtn.style.display = "none";
  noBtn.style.display = "none";

  message.style.display = "block";
  teddyOverlay.style.display = "block";
  retryBtn.style.display = "inline-block";

  heartsExplosion();
  tumbleTeddy();
});

// --- Hearts explosion ---
function heartsExplosion() {
  for (let i = 0; i < 25; i++) {
    const heart = document.createElement("div");
    heart.innerHTML = "💖";
    heart.style.position = "fixed";
    heart.style.left = "50%";
    heart.style.top = "50%";
    heart.style.fontSize = "20px";
    heart.style.pointerEvents = "none";
    document.body.appendChild(heart);

    const x = (Math.random() - 0.5) * 300;
    const y = (Math.random() - 0.5) * 300;

    heart.animate(
      [
        { transform: "translate(0,0)", opacity: 1 },
        { transform: `translate(${x}px, ${y}px)`, opacity: 0 }
      ],
      { duration: 1000 }
    );

    setTimeout(() => heart.remove(), 1000);
  }
}

// --- Teddy tumble continuously ---
let tumbleInterval;
function tumbleTeddy() {
  clearInterval(tumbleInterval);
  let angle = 0;
  tumbleInterval = setInterval(() => {
    angle += 15;
    teddyOverlay.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
  }, 100);
}

// --- Retry button click ---
retryBtn.addEventListener("click", () => {
  message.style.display = "none";
  teddyOverlay.style.display = "none";
  retryBtn.style.display = "none";

  prankMessage.style.display = "block";
});

// --- Return button click ---
returnBtn.addEventListener("click", () => {
  prankMessage.style.display = "none";

  message.style.display = "block";
  teddyOverlay.style.display = "block";
  retryBtn.style.display = "inline-block";
  tumbleTeddy();
});

// --- Cursor sparkles ---
document.addEventListener("mousemove", (e) => {
  const sparkle = document.createElement("div");
  sparkle.className = "sparkle";
  sparkle.innerHTML = "✨";
  sparkle.style.left = e.clientX + "px";
  sparkle.style.top = e.clientY + "px";
  document.body.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 400);
});
