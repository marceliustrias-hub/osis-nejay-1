
const nejayPhotoGrid = document.getElementById("galleryGrid");
const nejayPhotoCount = document.getElementById("photoCount");

nejayPhotoGrid.innerHTML =
  '<div class="empty">Memuat kenangan OSIS NEJAY 1...</div>';

fetch("https://api.github.com/repos/marceliustrias-hub/osis-nejay-1/contents/")
  .then(response => {
    if (!response.ok) {
      throw new Error("Gagal mengambil foto dari GitHub.");
    }
    return response.json();
  })
  .then(files => {
    const nejayPhotos = files.filter(file =>
      file.type === "file" &&
      /\.(jpg|jpeg|png|webp|gif)$/i.test(file.name)
    );

    nejayPhotoGrid.innerHTML = "";

    nejayPhotoCount.textContent =
      String(nejayPhotos.length).padStart(2, "0") + " MEMORIES";

    if (nejayPhotos.length === 0) {
      nejayPhotoGrid.innerHTML =
        '<div class="empty">Foto belum ditemukan.</div>';
      return;
    }

    nejayPhotos.forEach((photo, index) => {
      const card = document.createElement("div");
      card.className = "photo";

      const img = document.createElement("img");
      img.src = photo.download_url;
      img.alt = "Kenangan OSIS NEJAY 1 " + (index + 1);
      img.loading = "lazy";

      img.onerror = () => {
        card.remove();
      };

      img.onclick = () => {
        document.getElementById("viewerImage").src = img.src;
        document.getElementById("viewer").classList.add("active");
      };

      card.appendChild(img);
      nejayPhotoGrid.appendChild(card);
    });
  })
  .catch(error => {
    nejayPhotoGrid.innerHTML =
      '<div class="empty">' + error.message + '</div>';
  });
