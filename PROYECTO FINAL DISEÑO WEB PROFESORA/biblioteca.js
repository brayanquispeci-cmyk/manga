document.addEventListener("DOMContentLoaded", () => {
  const inputBuscar = document.getElementById("buscar");
  const selectCategoria = document.getElementById("filtro-categoria");
  const mangas = document.querySelectorAll(".manga-item");

  function filtrarMangas() {
    const texto = inputBuscar.value.toLowerCase();
    const categoria = selectCategoria.value;

    mangas.forEach((manga) => {
      const nombre = manga.dataset.nombre.toLowerCase();
      const categoriaManga = manga.dataset.categoria;

      const coincideNombre = nombre.includes(texto);
      const coincideCategoria = categoria === "todos" || categoria === categoriaManga;

      if (coincideNombre && coincideCategoria) {
        manga.style.display = "block";
      } else {
        manga.style.display = "none";
      }
    });
  }

  inputBuscar.addEventListener("input", filtrarMangas);
  selectCategoria.addEventListener("change", filtrarMangas);
});
