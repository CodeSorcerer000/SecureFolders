// Setup file is an asset on the latest GitHub Release. The file name must match exactly.
const DOWNLOAD_URL = "https://github.com/CodeSorcerer000/SecureFolders/releases/latest/download/SecureFolders-Setup-2.0.exe";

document.querySelectorAll(".download").forEach(a => a.href = DOWNLOAD_URL);
document.getElementById("year").textContent = new Date().getFullYear();

// Show sections as they scroll into view
if ("IntersectionObserver" in window) {
  const seen = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.remove("wait");
    seen.unobserve(e.target);
  }), { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach(el => { el.classList.add("wait"); seen.observe(el); });
}
