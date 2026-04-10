// IMAGE-SLIDER

let items = document.querySelectorAll('.slider .list .item');
let next = document.getElementById('next');
let prev = document.getElementById('prev');
let thumbnails = document.querySelectorAll('.thumbnail .item');

let countItem = items.length;
let itemActive = 0;

next.onclick = function () {
  itemActive = itemActive + 1;
  if (itemActive >= countItem) {
    itemActive = 0;
  }
  showSlider();
};
prev.onclick = function () {
  itemActive = itemActive - 1;
  if (itemActive < 0) {
    itemActive = countItem - 1;
  }
  showSlider();
};

// Auto work slider

let refreshInterval = setInterval(() => {
  next.click();
}, 5000);

function showSlider() {
  let itemActiveOld = document.querySelector('.slider .list .item.active');
  let thumbnailActiveOld = document.querySelector('.thumbnail .item.active');
  itemActiveOld.classList.remove('active');
  thumbnailActiveOld.classList.remove('active');

  items[itemActive].classList.add('active');
  thumbnails[itemActive].classList.add('active');

  clearInterval(refreshInterval);
  let refreshInterval = setInterval(() => {
    next.click();
  }, 6000);
}

thumbnails.forEach((thumbnails, index) => {
  thumbnails.addEventListener('click', () => {
    itemActive = index;
    showSlider();
  });
});
