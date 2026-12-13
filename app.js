const Images = ['1.jpg', '2.jpg', '3.jpg', ];
const targetImage = document.querySelector('.profile-image img');

let index = 0;

targetImage.addEventListener('click', () => {
  index = (index + 1) % Images.length;
  targetImage.src = 'Images/' + Images[index];
});
