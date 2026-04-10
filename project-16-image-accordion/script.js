//  IMAGE-ACCORDION

const items = document.querySelectorAll('.item');

let imgeURLs = [
  'images/cat-1.jpg',
  'images/cat-2.jpg',
  'images/cat-3.jpg',
  'images/cat-4.jpg',
  'images/cat-5.jpg',
];

// initiall empty

let deviceType = '';

let events = {
  mouse: {
    start: 'mouseover',
    end: 'mouseout',
  },
  touch: {
    start: 'touchstart',
    end: 'touchend',
  },
};

const isTouchDevice = () => {
  try {
    document.createEvent('TouchEvent');
    deviceType = 'touch';
    return true;
  } catch (e) {
    deviceType = 'mouse';
    return false;
  }
};

isTouchDevice();

items.forEach((item, index) => {
  let img = document.createElement('img');
  img.setAttribute('src', imgeURLs[index]);
  img.style.width = '100%';
  img.style.height = '100%';
  img.style.objectFit = 'cover';
  img.style.height = '100%';
  item.appendChild(img);

  // Initial CSS properties for all times

  item.style.flex = '1';
  item.style.transition = 'flex 0.8s ease';
  item.addEventListener(events[deviceType].start, () => {
    item.style.flex = '9'; // Expand the item
  });
  item.style.flex = '1';
  item.style.transition = 'flex 0.8s ease';
  item.addEventListener(events[deviceType].end, () => {
    item.style.flex = '1'; // Contract the item
  });
});
