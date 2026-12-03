
const OWNER = "marceliustrias-hub";
const REPO = "osis-nejay-1";

const gallery = document.getElementById("galleryGrid");
const photoCount = document.getElementById("photoCount");

gallery.innerHTML = '<div class="empty">Memuat foto kenangan...</div>';

fetch(`https://api.github.com/repos/${OWNER}/${REPO}/contents/`)
  .then(response => {
    if (!response.ok) {
      throw new Error("GitHub gagal mengambil daftar foto.");
    }
    return response.json();
  })
  .then(files => {
    const photos = files.filter(file =>
      file.type === "file" &&
      /\.(jpg|jpeg|png|webp|gif)$/i.test(file.name)
    );

    gallery.innerHTML = "";
    photoCount.textContent =
      String(photos.length).padStart(2, "0") + " MEMORIES";

    if (photos.length === 0) {
      gallery.innerHTML =
        '<div class="empty">Foto belum ditemukan.</div>';
      return;
    }

    photos.forEach((photo, index) => {
      const card = document.createElement("div");
      card.className = "photo";

      const img = document.createElement("img");
      img.src = photo.download_url;
      img.alt = "Kenangan OSIS NEJAY 1 " + (index + 1);
      img.loading = "lazy";

      img.onclick = () => {
        document.getElementById("viewerImage").src = img.src;
        document.getElementById("viewer").classList.add("active");
      };

      card.appendChild(img);
      gallery.appendChild(card);
    });
  })
  .catch(error => {
    gallery.innerHTML =
      '<div class="empty">' + error.message + '</div>';
  });
