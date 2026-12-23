// Setup file is an asset on the latest GitHub Release. The file name must match exactly.
const DOWNLOAD_URL = "https://github.com/CodeSorcerer000/SecureFolders/releases/latest/download/SecureFolders-Setup-3.0.exe";

document.querySelectorAll(".download").forEach(a => a.href = DOWNLOAD_URL);
document.getElementById("year").textContent = new Date().getFullYear();

// Hero demo: scramble or reveal the example note
const vault = document.getElementById("vault");
const secret = document.getElementById("secret");
const button = document.getElementById("toggle");
const icon = document.getElementById("lockIcon");
const text = secret.textContent;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789#$%&@*";
const scramble = from => text.split("").map((c, i) =>
  i < from || c === " " ? c : chars[Math.floor(Math.random() * chars.length)]).join("");
let open = false, timer;

secret.textContent = scramble(0);
button.addEventListener("click", () => {
  clearInterval(timer);
  open = !open;
  vault.classList.toggle("open", open);
  icon.classList.toggle("bi-unlock-fill", open);
  icon.classList.toggle("bi-lock-fill", !open);
  button.textContent = open ? "Lock it again" : "Unlock the example";
  if (!open || still) { secret.textContent = open ? text : scramble(0); return; }
  let shown = 0;
  timer = setInterval(() => {
    shown += 2;
    secret.textContent = scramble(shown);
    if (shown >= text.length) clearInterval(timer);
  }, 30);
});

// Close the mobile menu after choosing a section
document.querySelectorAll("#menu .nav-link").forEach(link => link.addEventListener("click", () =>
  bootstrap.Collapse.getInstance(document.getElementById("menu"))?.hide()));

// Scroll progress line
const line = document.querySelector(".progress-line");
const progress = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  line.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
};
addEventListener("scroll", progress, { passive: true });
addEventListener("resize", progress);
progress();

// Reveal items one after another as they scroll into view
if ("IntersectionObserver" in window && !still) {
  const seen = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.remove("wait");
    seen.unobserve(e.target);
    // Remove the helper classes afterwards so later effects are not delayed
    setTimeout(() => e.target.classList.remove("reveal"), 1200);
  }), { threshold: 0.12 });
  document.querySelectorAll("header .shot, main h2, .panel, .steps li, .accordion-item, #contact img").forEach(el => {
    const group = el.closest(".row, .accordion");
    const index = group ? [...group.children].indexOf(el.closest(".row > *, .accordion > *")) : 0;
    el.style.setProperty("--delay", `${Math.max(index, 0) * 0.1}s`);
    el.classList.add("reveal", "wait");
    seen.observe(el);
  });
}

// Light follows the pointer across feature panels
document.querySelectorAll(".panel").forEach(panel => panel.addEventListener("pointermove", e => {
  const box = panel.getBoundingClientRect();
  panel.style.setProperty("--x", `${e.clientX - box.left}px`);
  panel.style.setProperty("--y", `${e.clientY - box.top}px`);
}));
