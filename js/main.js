const cards = document.querySelector('.cards__list');

/* LIKE */

function handleLikeClick(likeButton) {
  let likeNumber = likeButton.querySelector('.card__button-text');

  likeButton.classList.toggle('active');

  if (likeButton.classList.contains('active')) {
    likeNumber.textContent = parseInt(likeNumber.textContent, 10) + 1;
  } else {
    likeNumber.textContent = parseInt(likeNumber.textContent, 10) - 1;
  }
}

/* MODIFICATIONS */

function handleModClick(modList, currentModButton) {
  const modButtons = modList.querySelectorAll('.materials__button');

  modButtons.forEach((button) => {
    button.classList.remove('materials__button--active');
  });

  currentModButton.classList.add('materials__button--active');
}

cards.addEventListener('click', (e) => {
  if (e.target.closest('.card__button--favourite')) {
    const likeButton = e.target.closest('.card__button--favourite');

    handleLikeClick(likeButton);
  }

  if (e.target.closest('.materials__button')) {
    const modList = e.target.closest('.materials');
    const currentModButton = e.target.closest('.materials__button');

    handleModClick(modList, currentModButton);
  }

  if (e.target.closest('.card')) {
    const card = e.target.closest('.card');

    if (!e.target.closest('button') && !e.target.closest('a')) {
      const cardLink = card.dataset.href;

      if (cardLink) {
        window.open(cardLink, '_blank');
      }
    }
  }
});
