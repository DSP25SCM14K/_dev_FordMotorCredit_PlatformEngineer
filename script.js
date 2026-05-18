const phrases = [
  "streaming and batch pipelines orchestrated with Airflow DAGs",
  "Terraform modules provisioning repeatable GCP environments",
  "BigQuery partitions and clustering tuned for analytics cost",
  "Data Catalog lineage wired into metadata and quality signals",
  "Tekton and Cloud Build gates moving releases in hours",
  "least-privilege IAM policies managed as platform code"
];

const rotatingText = document.getElementById("rotatingText");
let phraseIndex = 0;

window.setInterval(() => {
  phraseIndex = (phraseIndex + 1) % phrases.length;
  rotatingText.animate(
    [
      { opacity: 1, transform: "translateY(0)" },
      { opacity: 0, transform: "translateY(-8px)" },
      { opacity: 0, transform: "translateY(8px)" },
      { opacity: 1, transform: "translateY(0)" }
    ],
    { duration: 520, easing: "ease" }
  );
  window.setTimeout(() => {
    rotatingText.textContent = phrases[phraseIndex];
  }, 245);
}, 2600);

const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

reveals.forEach((item) => observer.observe(item));

const heroMedia = document.querySelector(".hero-media");

if (heroMedia && window.matchMedia("(pointer: fine)").matches) {
  heroMedia.addEventListener("pointermove", (event) => {
    const bounds = heroMedia.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroMedia.style.transform = `rotateX(${y * -4}deg) rotateY(${x * 5}deg)`;
  });

  heroMedia.addEventListener("pointerleave", () => {
    heroMedia.style.transform = "";
  });
}

const canvas = document.getElementById("platformCanvas");
const ctx = canvas.getContext("2d");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const nodes = [];
const palette = ["#4ad7ff", "#4cf0a5", "#f6b756", "#ff7567"];

function resizeCanvas() {
  const scale = window.devicePixelRatio || 1;
  canvas.width = Math.floor(window.innerWidth * scale);
  canvas.height = Math.floor(window.innerHeight * scale);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
}

function seedNodes() {
  nodes.length = 0;
  const count = Math.min(82, Math.max(36, Math.floor(window.innerWidth / 23)));
  for (let i = 0; i < count; i += 1) {
    nodes.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: -0.18 + Math.random() * 0.52,
      vy: -0.14 + Math.random() * 0.28,
      phase: Math.random() * Math.PI * 2,
      size: 1 + Math.random() * 2.3,
      color: palette[i % palette.length]
    });
  }
}

function drawMesh(time = 0) {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  ctx.globalCompositeOperation = "lighter";

  nodes.forEach((node, index) => {
    node.x += node.vx;
    node.y += node.vy + Math.sin(time / 1000 + node.phase) * 0.05;

    if (node.x > window.innerWidth + 20) node.x = -20;
    if (node.x < -20) node.x = window.innerWidth + 20;
    if (node.y > window.innerHeight + 20) node.y = -20;
    if (node.y < -20) node.y = window.innerHeight + 20;

    ctx.beginPath();
    ctx.fillStyle = node.color;
    ctx.globalAlpha = 0.18;
    ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
    ctx.fill();

    for (let j = index + 1; j < Math.min(nodes.length, index + 6); j += 1) {
      const other = nodes[j];
      const dx = other.x - node.x;
      const dy = other.y - node.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 150) {
        ctx.beginPath();
        ctx.strokeStyle = node.color;
        ctx.globalAlpha = (150 - distance) / 3000;
        ctx.moveTo(node.x, node.y);
        ctx.lineTo(other.x, other.y);
        ctx.stroke();
      }
    }
  });

  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";

  if (!reducedMotion) {
    window.requestAnimationFrame(drawMesh);
  }
}

resizeCanvas();
seedNodes();
drawMesh();

window.addEventListener("resize", () => {
  resizeCanvas();
  seedNodes();
});
