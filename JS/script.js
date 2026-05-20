const viewAllBtn = document.getElementById('view-all-btn');
const hiddenProducts = document.querySelectorAll('.product-card.hidden');

viewAllBtn.addEventListener('click', () => {
  hiddenProducts.forEach(product => product.classList.remove('hidden'));
  viewAllBtn.style.display = 'none'; // hide button after clicked
});


