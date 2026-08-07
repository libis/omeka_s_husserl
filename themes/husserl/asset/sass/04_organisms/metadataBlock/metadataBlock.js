function metadataBlock(card) {
  card.addEventListener('click', () => {
    window.location = card.dataset.url;
  });
}

window.addEventListener('load', () => {
  if(window.location.href.includes('item/browse')) {
    document.querySelectorAll('.manuscript-page-card').forEach(card => {
      metadataBlock(card)
    });
  }
});