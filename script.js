// Change this if the setup file is hosted elsewhere (for example a GitHub Releases link).
const DOWNLOAD_URL = "downloads/SecureFolders-Setup-1.0.exe";

const links = document.querySelectorAll(".download");
const info = document.getElementById("info");
links.forEach(a => a.href = DOWNLOAD_URL);
document.getElementById("year").textContent = new Date().getFullYear();

// Show the real file size, or say so if the file has not been uploaded yet.
if (location.protocol.startsWith("http") && !DOWNLOAD_URL.startsWith("http")) {
  fetch(DOWNLOAD_URL, { method: "HEAD" }).then(res => {
    if (!res.ok) {
      info.textContent = "The download isn’t available right now. Please contact us.";
      links.forEach(a => { a.classList.add("disabled"); a.removeAttribute("href"); });
      return;
    }
    const bytes = Number(res.headers.get("content-length"));
    if (bytes) info.textContent += `, ${(bytes / 1048576).toFixed(1)} MB`;
  }).catch(() => {});
}
