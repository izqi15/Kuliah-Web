console.log("API.JS BERJALAN");

const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=8";
const loading = document.querySelector("#loading");
const errorMessage = document.querySelector("#error-message");
const errorDetail = document.querySelector("#error-detail");
const animeList = document.querySelector("#anime-list");
const resultCount = document.querySelector("#result-count");
const refreshButton = document.querySelector("#refresh-button");
const retryButton = document.querySelector("#retry-button");

async function getPostData() {
  loading.classList.remove("hidden");
  errorMessage.classList.add("hidden");
  animeList.innerHTML = "";
  resultCount.textContent = "Sedang mengambil data...";
  refreshButton.disabled = true;
  refreshButton.textContent = "Memuat...";

  try {
    const response = await fetch(API_URL, { method: "GET" });
    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
    const posts = await response.json();
    if (!Array.isArray(posts) || posts.length === 0) throw new Error("Data tidak ditemukan.");

    posts.forEach((post) => {
      const card = document.createElement("article");
      card.className = "rounded-2xl border border-white/10 bg-slate-900 p-6 transition hover:border-blue-500/40";
      card.innerHTML = `
        <p class="text-sm font-semibold text-blue-400">POST #${post.id}</p>
        <h2 class="mt-3 text-lg font-bold capitalize">${escapeHTML(post.title)}</h2>
        <p class="mt-3 text-sm leading-6 text-slate-400">${escapeHTML(post.body)}</p>
        <p class="mt-5 text-xs text-slate-500">User ID: ${post.userId}</p>
      `;
      animeList.appendChild(card);
    });
    resultCount.textContent = `Berhasil menampilkan ${posts.length} postingan.`;
  } catch (error) {
    errorDetail.textContent = "Data gagal diambil. Periksa koneksi internet lalu coba lagi.";
    errorMessage.classList.remove("hidden");
    resultCount.textContent = "Data gagal dimuat.";
    console.error("Gagal mengambil data:", error);
  } finally {
    loading.classList.add("hidden");
    refreshButton.disabled = false;
    refreshButton.textContent = "Muat Ulang Data";
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

refreshButton.addEventListener("click", getPostData);
retryButton.addEventListener("click", getPostData);
getPostData();
