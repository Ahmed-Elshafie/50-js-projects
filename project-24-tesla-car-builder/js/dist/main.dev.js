"use strict";

// TESLA-CAR-BUILDER
var topBar = document.querySelector('#top-bar');
var exteriorColorSection = document.querySelector('#exterior-buttons');
var interiorColorSection = document.querySelector('#interior-buttons');
var exteriorImage = document.querySelector('#exterior-image');
var interiorImage = document.querySelector('#interior-image');
var wheelButtonsSection = document.querySelector('#wheel-buttons');
var performanceBtn = document.querySelector('#performance-btn');
var totalPriceElement = document.querySelector('#total-price');
var fullSelfDrivingCheckbox = document.querySelector('#full-self-driving-checkbox');
var accessoryCheckboxes = document.querySelectorAll('.accessory-form-checkbox');
var downPaymentElement = document.querySelector('#down-payment');
var monthlyPaymentElement = document.querySelector('#monthly-payment');
var basePrice = 52490;
var currentPrice = basePrice;
var selectedColor = 'Stealth Grey';
var selectedOptions = {
  'Performance Wheels': false,
  'Performance Package': false,
  'Full Self-Driving': false
};
var pricing = {
  'Performance Wheels': 2500,
  'Performance Package': 5000,
  'Full Self-Driving': 8500,
  Accessories: {
    'Center Console Trays': 35,
    Sunshade: 105,
    'All-Weather Interior Liners': 225
  }
}; // Update total price in the UI

var updateTotalPrice = function updateTotalPrice() {
  // Reset the current price to base price
  currentPrice = basePrice; // Performance Wheels Option

  if (selectedOptions['Performance Wheels']) {
    currentPrice += pricing['Performance Wheels'];
  } // Performance Package Option


  if (selectedOptions['Performance Package']) {
    currentPrice += pricing['Performance Package'];
  } // Full Self Drving Option


  if (selectedOptions['Full Self-Driving']) {
    currentPrice += pricing['Full Self-Driving'];
  } // Accessory Checkboxes


  accessoryCheckboxes.forEach(function (checkbox) {
    // Extract the accessory label
    var accessoryLabel = checkbox.closest('label').querySelector('span').textContent.trim();
    var accessoryPrice = pricing['Accessories'][accessoryLabel]; // Add to current price if accessory is selected

    if (checkbox.checked) {
      currentPrice += accessoryPrice;
    }
  }); // Update total price in the UI

  totalPriceElement.textContent = "$".concat(currentPrice.toLocaleString());
  updatePaymentBreakdown();
}; // Update payment breakdown based on current price


var updatePaymentBreakdown = function updatePaymentBreakdown() {
  // Calculate down payment
  var downPayment = currentPrice * 0.1;
  downPaymentElement.textContent = "$".concat(downPayment.toLocaleString()); // Calculate loan details (assuming 60-month loan and 3% interest rate)

  var loanTermMonths = 60;
  var interestRate = 0.03;
  var loanAmount = currentPrice - downPayment; // Monthly payment formula: P * (r(1+r)^n) / ((1+r)^n - 1)

  var monthlyInterestRate = interestRate / 12;
  var monthlyPayment = loanAmount * (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, loanTermMonths)) / (Math.pow(1 + monthlyInterestRate, loanTermMonths) - 1);
  monthlyPaymentElement.textContent = "$".concat(Number(monthlyPayment.toFixed(2)).toLocaleString());
}; // Handle Top Bar On Scroll


var handleScroll = function handleScroll() {
  var atTop = window.scrollY === 0;
  topBar.classList.toggle('visible-bar', atTop);
  topBar.classList.toggle('hidden-bar', !atTop);
}; // Image Mapping


var exteriorImages = {
  'Stealth Grey': './images/model-y-stealth-grey.jpg',
  'Pearl White': './images/model-y-pearl-white.jpg',
  'Deep Blue': './images/model-y-deep-blue-metallic.jpg',
  'Solid Black': './images/model-y-solid-black.jpg',
  'Ultra Red': './images/model-y-ultra-red.jpg',
  Quicksilver: './images/model-y-quicksilver.jpg'
};
var interiorImages = {
  Dark: './images/model-y-interior-dark.jpg',
  Light: './images/model-y-interior-light.jpg'
}; // Handle Color Selection / change car photo

var handleColorButtonClick = function handleColorButtonClick(event) {
  var button; // console.log(event.target.tagName);

  if (event.target.tagName === 'IMG') {
    button = event.target.closest('button');
  } else if (event.target.tagName === 'BUTTON') {
    button = event.target;
  }

  if (button) {
    var buttons = event.currentTarget.querySelectorAll('button');
    buttons.forEach(function (btn) {
      return btn.classList.remove('btn-selected');
    });
    button.classList.add('btn-selected'); // Change exterior image

    if (event.currentTarget === exteriorColorSection) {
      selectedColor = button.querySelector('img').alt;
      updateExteriorImage();
    } // Change interior image


    if (event.currentTarget === interiorColorSection) {
      var color = button.querySelector('img').alt;
      interiorImage.src = interiorImages[color];
    }
  }
}; // Update  exterior image based on color and wheels


var updateExteriorImage = function updateExteriorImage() {
  var performanceSuffix = selectedOptions['Performance Wheels'] ? '-performance' : '';
  var colorKey = selectedColor in exteriorImages ? selectedColor : 'Stealth Grey';
  exteriorImage.src = exteriorImages[colorKey].replace('.jpg', "".concat(performanceSuffix, ".jpg"));
}; // Wheel Selection


var handleWheelButtonClick = function handleWheelButtonClick(event) {
  if (event.target.tagName === 'BUTTON') {
    var buttons = document.querySelectorAll('#wheel-buttons button');
    buttons.forEach(function (btn) {
      return btn.classList.remove('bg-gray-700', 'text-white');
    }); // Add selected styles to clicked buttons

    event.target.classList.add('bg-gray-700', 'text-white');
    selectedOptions['Performance Wheels'] = event.target.textContent.includes('Performance');
    updateExteriorImage();
    updateTotalPrice();
  }
}; // Performance Package Selection


var handlePerformanceButtonClick = function handlePerformanceButtonClick() {
  var isSelected = performanceBtn.classList.toggle('bg-gray-700');
  performanceBtn.classList.toggle('text-white'); // Update selected options

  selectedOptions['Performance Package'] = isSelected;
  updateTotalPrice();
}; // Full Self Driving Selection


var fullSelfDrivingChange = function fullSelfDrivingChange() {
  selectedOptions['Full Self-Driving'] = fullSelfDrivingCheckbox.checked;
  updateTotalPrice();
}; // Handle Accessory Checkbox Listeners


accessoryCheckboxes.forEach(function (checkbox) {
  checkbox.addEventListener('change', function () {
    updateTotalPrice();
  });
}); // Initial Update Total Price

updateTotalPrice(); // Event Listeners

window.addEventListener('scroll', function () {
  requestAnimationFrame(handleScroll);
});
exteriorColorSection.addEventListener('click', handleColorButtonClick);
interiorColorSection.addEventListener('click', handleColorButtonClick);
wheelButtonsSection.addEventListener('click', handleWheelButtonClick);
performanceBtn.addEventListener('click', handlePerformanceButtonClick);
fullSelfDrivingCheckbox.addEventListener('change', fullSelfDrivingChange);