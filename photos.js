
const OWNER = "marceliustrias-hub";
const REPO = "osis-nejay-1";

const gallery = document.getElementById("gallery");

gallery.innerHTML = "Memuat kenangan OSIS NEJAY 1...";

const style = document.createElement("style");
style.textContent = `
  #gallery {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    padding: 15px;
  }

  #gallery img {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border-radius: 12px;
    background: #222;
  }
`;
document.head.appendChild(style);

fetch(`https://api.github.com/repos/${OWNER}/${REPO}/contents/`)
  .then(response => {
    if (!response.ok) throw new Error("Gagal mengambil daftar foto");
    return response.json();
  })
  .then(files => {
    const photos = files.filter(file =>
      file.type === "file" &&
      /\.(jpg|jpeg|png|webp|gif)$/i.test(file.name)
    );

    gallery.innerHTML = "";

    if (photos.length === 0) {
      gallery.textContent = "Belum ada foto ditemukan.";
      return;
    }

    photos.forEach(photo => {
      const img = document.createElement("img");
      img.src = photo.download_url;
      img.alt = "Kenangan OSIS NEJAY 1";
      img.loading = "lazy";
      gallery.appendChild(img);
    });
  })
  .catch(error => {
    gallery.textContent = "Gagal memuat foto: " + error.message;
  });
