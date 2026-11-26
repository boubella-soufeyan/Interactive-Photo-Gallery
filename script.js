// Appelée quand la souris survole (ou donne le focus à) une image
function upDate(previewPic) {
  console.log("Événement déclenché !");
  console.log("alt :", previewPic.alt);
  console.log("src :", previewPic.src);

  const image = document.getElementById("image");
  image.innerHTML = previewPic.alt;
  image.style.backgroundImage = "url('" + previewPic.src + "')";
}

// Appelée quand la souris quitte l'image : retour à l'état d'origine
function undo() {
  const image = document.getElementById("image");
  image.style.backgroundImage = "url('')";
  image.innerHTML = "Hover over an image below to display here.";
}
