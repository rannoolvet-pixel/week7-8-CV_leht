const images = ['1.jpg', '2.jpg', '3.jpg', ];
const targetImage = document.querySelector('.profile-image img');

let index = 0;

targetImage.addEventListener('click', () => {
  index = (index + 1) % images.length;
  targetImage.src = 'images/' + images[index];
});
