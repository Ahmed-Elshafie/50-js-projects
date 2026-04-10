let listCart = [];

// Get data cart from cookie

function checkCart() {
  var cookieValue = document.cookie
    .split('; ')
    .find((row) => row.startsWith('listCart='));
  if (cookieValue) {
    listCart = JSON.parse(cookieValue.split('=')[1]);
  }
}

checkCart();
addCartToHTML();
console.log('البيانات اللي جاية من الكوكيز هي: ', listCart);

function addCartToHTML() {
  // Clear data from HTML
  let listCartHTML = document.querySelector('.returnCart .list');
  let totalQuantityHTML = document.querySelector('.totalQuantity');
  let totalPriceHTML = document.querySelector('.totalPrice');

  listCartHTML.innerHTML = '';
  let totalQuantity = 0;
  let totalPrice = 0;

  // If has product in cart
  if (listCart) {
    listCart.forEach((product) => {
      if (product) {
        let newP = document.createElement('div');
        newP.classList.add('item');
        newP.innerHTML = `
          <img src="${product.image}" alt="" />
              <div class="info">
                <div class="name">${product.name}</div>
                <div class="price">$${product.price}</div>
              </div>
              <div class="quantity">${product.quantity}</div>
              <div class="returnPrice">$${product.price * product.quantity}</div>
              `;
        listCartHTML.appendChild(newP);

        totalQuantity = totalQuantity + product.quantity;
        totalPrice = totalPrice + product.price * product.quantity;
      }
    });
  }
  totalQuantityHTML.innerText = totalQuantity;
  totalPriceHTML.innerText = '$' + totalPrice;
}
