let iconCart = document.querySelector('.iconCart');
let cart = document.querySelector('.cart');
let container = document.querySelector('.container');
let close = document.querySelector('.close');

iconCart.addEventListener('click', () => {
  if (cart.style.right == '-100%') {
    cart.style.right = '0';
    container.style.transform = 'translateX(-400px)';
  } else {
    cart.style.right = '-100%';
    container.style.transform = 'translateX(0)';
  }
});

close.addEventListener('click', () => {
  cart.style.right = '-100%';
  container.style.transform = 'translateX(0)';
});

let products = null;

// Get data from JSON file
fetch('product.json')
  .then((response) => response.json())
  .then((data) => {
    products = data;
    addDataToHTML();
  });

// Show data in list html

function addDataToHTML() {
  // Remove data default in html
  let listProductHTML = document.querySelector('.listProduct');
  listProductHTML.innerHTML = '';

  // Add new data

  if (products != null) {
    products.forEach((product) => {
      let newProduct = document.createElement('div');
      newProduct.classList.add('item');
      newProduct.innerHTML = `
       <img src="${product.image}" />
          <h2>${product.name}</h2>
          <div class="price">$${product.price}</div>
          <button onClick="addCart(${product.id})">Add To Cart</button>
      `;
      listProductHTML.appendChild(newProduct);
    });
  }
}

let listCart = [];
// And i get cookie data cart
function checkCart() {
  var cookieValue = document.cookie
    .split('; ')
    .find((row) => row.startsWith('listCart='));
  if (cookieValue) {
    listCart = JSON.parse(cookieValue.split('=')[1]);
  }
}

checkCart();

function addCart($idProduct) {
  let productCopy = JSON.parse(JSON.stringify(products));

  // If this products is not ins the cart
  if (!listCart[$idProduct]) {
    let dataProduct = productCopy.filter(
      (product) => product.id == $idProduct,
    )[0];

    // Add data product in data
    listCart[$idProduct] = dataProduct;
    listCart[$idProduct].quantity = 1;
  } else {
    // If this product is already in the cart
    // i just increase the quantity
    listCart[$idProduct].quantity++;
  }
  // I will save data cart in cookie
  // To save this data cart when i turn of the computer
  let maxAge = 'max-age=' + 24 * 60 * 60;

  document.cookie =
    'listCart=' + JSON.stringify(listCart) + '; ' + maxAge + '; path=/;';
}
addCartToHTML();

function addCartToHTML() {
  // Clear data default
  let listCartHTML = document.querySelector('.listCart');
  listCartHTML.innerHTML = '';

  let totalHTML = document.querySelector('.totalQuantity');
  let totalQuantity = 0;

  if (listCart) {
    listCart.forEach((product) => {
      if (product) {
        let newCart = document.createElement('div');
        newCart.classList.add('item');
        newCart.innerHTML = `
          <img src="${product.image}" />
          <div class="content">
            <div class="name">${product.name}</div>
            <div class="price">$${product.price}</div>
          </div>

          <div class="quantity">
                <button onclick="changeQuantity(${product.id}, '-')">-</button>
            <span class="value">${product.quantity}</span>
            <button onclick="changeQuantity(${product.id}, '+')">+</button>
          </div>
         `;
        listCartHTML.appendChild(newCart);
        totalQuantity = totalQuantity + product.quantity;
      }
      totalHTML.innerText = totalQuantity;
    });
  }
}
function changeQuantity($idProduct, $type) {
  switch ($type) {
    case '+':
      listCart[$idProduct].quantity++;
      break;
    case '-':
      listCart[$idProduct].quantity--;
      if (listCart[$idProduct].quantity <= 0) {
        delete listCart[$idProduct];
      }
      break;

    default:
      break;
  }
  // Save new datain cookie
  let timeSave = 'expires=Sat, 21 Mar 2026 23:59:59 UTC';
  document.cookie =
    'listCart=' + JSON.stringify(listCart) + '; ' + timeSave + '; path=/;';

  // Reload list cart in HTML
  addCartToHTML();
}
