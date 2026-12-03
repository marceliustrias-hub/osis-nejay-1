
const photos = [
  "IMG-20251220-WA0023.jpg",
  // Tambahkan nama foto lainnya di sini
];

const gallery = document.getElementById("gallery");

photos.forEach((photo) => {
  const img = document.createElement("img");

  img.src = photo;
  img.alt = "Kenangan OSIS NEJAY 1";
  img.loading = "lazy";

  gallery.appendChild(img);
});

