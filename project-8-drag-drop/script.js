// DRAG-DROP
let lists = document.getElementsByClassName('list');
let rightBox = document.getElementById('right');
let leftBox = document.getElementById('left');
let selected = null;

for (let list of lists) {
  list.addEventListener('dragstart', function (e) {
    selected = e.target;

    //Allow escape on the right
    rightBox.addEventListener('dragover', function (e) {
      e.preventDefault();
    });
    rightBox.addEventListener('drop', function (e) {
      if (selected) {
        rightBox.appendChild(selected);
        selected = null;
      }
    });
    //Allow escape in the north (reverse)

    leftBox.addEventListener('dragover', function (e) {
      e.preventDefault();
    });
    leftBox.addEventListener('drop', function (e) {
      if (selected) {
        leftBox.appendChild(selected);
        selected = null;
      }
    });
  });
}
