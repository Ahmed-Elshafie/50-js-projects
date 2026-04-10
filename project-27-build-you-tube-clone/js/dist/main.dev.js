"use strict";

// BUILD-YOU-TUBE-CLONE
var menuButton = document.querySelectorAll('.menu-button');
var screenOverlay = document.querySelector('.screen-overlay');
var themeButton = document.querySelector('.theme-button i'); // LocalStorage darkmode

if (localStorage.getItem('darkmode') === 'enabled') {
  document.body.classList.toggle('dark-mode');
  themeButton.classList.replace('uil-moon', 'uil-sun');
} else {
  themeButton.classList.replace('uil-sun', 'uil-moon');
} // Toggle darkmode


themeButton.addEventListener('click', function () {
  var isDarkMode = document.body.classList.toggle('dark-mode');
  localStorage.setItem('darkmode', isDarkMode ? 'enabled' : 'disabled');
  themeButton.classList.toggle('uil-sun', isDarkMode);
  themeButton.classList.toggle('uil-moon', !isDarkMode);
}); // Toggle sidebar visibility when menu buttons are Clicked

menuButton.forEach(function (button) {
  button.addEventListener('click', function () {
    document.body.classList.toggle('sidebar-hidden');
  });
}); // Toggle sidebar visibility when menu buttons are Clicked

screenOverlay.addEventListener('click', function () {
  document.body.classList.toggle('sidebar-hidden');
}); //Show sidebar on large screen

if (window.innerWidth >= 768) {
  document.body.classList.remove('sidebar-hidden');
}