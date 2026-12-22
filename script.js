// Google Drive direct-download link. To publish a new version, change the file ID.
const FILE_ID = "1awlZ6K_Uvx6TeZ4pe6zKqFaril2UgX0B";
const DOWNLOAD_URL = `https://drive.google.com/uc?export=download&id=${FILE_ID}`;

const links = document.querySelectorAll(".download");
links.forEach(a => a.href = DOWNLOAD_URL);
document.getElementById("year").textContent = new Date().getFullYear();
