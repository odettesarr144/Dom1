// Sélection des éléments
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const deleteBtns = document.querySelectorAll(".fa-trash-alt");
const heartBtns = document.querySelectorAll(".fa-heart");
const totalDisplay = document.querySelector(".total");

// =========================
// FONCTION CALCUL TOTAL
// =========================
function updateTotal() {
  let total = 0;

  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    const unitPriceText = card.querySelector(".unit-price").textContent;
    const unitPrice = parseInt(unitPriceText); // enlève automatiquement le "$"
    const quantity = parseInt(card.querySelector(".quantity").textContent);

    total += unitPrice * quantity;
  });

  totalDisplay.textContent = total + " $";
}

// =========================
// BOUTON PLUS
// =========================
plusBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    const quantitySpan = this.parentElement.querySelector(".quantity");
    quantitySpan.textContent = parseInt(quantitySpan.textContent) + 1;
    updateTotal();
  });
});

// =========================
// BOUTON MOINS
// =========================
minusBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    const quantitySpan = this.parentElement.querySelector(".quantity");

    if (parseInt(quantitySpan.textContent) > 0) {
      quantitySpan.textContent = parseInt(quantitySpan.textContent) - 1;
      updateTotal();
    }
  });
});

// =========================
// SUPPRIMER PRODUIT 
// =========================
deleteBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    // On remonte jusqu'au conteneur principal du produit
    const product =
      this.parentElement.parentElement.parentElement.parentElement;

    product.remove();

    updateTotal();
  });
});

// =========================
// COEUR FAVORI
// =========================
heartBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    this.classList.toggle("text-danger"); // rouge Bootstrap
  });
});
