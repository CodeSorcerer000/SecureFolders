// Setup file is an asset on the latest GitHub Release. The file name must match exactly.
const DOWNLOAD_URL = "https://github.com/CodeSorcerer000/SecureFolders/releases/latest/download/SecureFolders-Setup-1.0.exe";

document.querySelectorAll(".download").forEach(a => a.href = DOWNLOAD_URL);
document.getElementById("year").textContent = new Date().getFullYear();
