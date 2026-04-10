// THE CRAZY SUBMIT BUTTON

let usernameRef = document.getElementById('username');
let passwordRef = document.getElementById('password');
let submitBtn = document.getElementById('submit');
let messageRef = document.getElementById('message-ref');

let isUsernameValid = () => {
  const usernameRegex = /^[A-Za-z][A-Za-z0-9_.]{2,14}$/;
  return usernameRegex.test(usernameRef.value);
};

let isPasswordValid = () => {
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=\[\]{};:'",.<>\/?`~\\|])[A-Za-z\d!@#$%^&*()_\-+=\[\]{};:'",.<>\/?`~\\|]{8,}$/;
  return passwordRegex.test(passwordRef.value);
};

usernameRef.addEventListener('input', () => {
  if (!isPasswordValid()) {
    messageRef.style.visibility = 'hidden';
    usernameRef.style.cssText =
      'border-color: #f21b3f; background-color: #ffc4c3';
  } else {
    usernameRef.style.cssText =
      'border-color: #b3e9c7; background-color: #f0fff1';
  }
});

passwordRef.addEventListener('input', () => {
  if (!isPasswordValid()) {
    messageRef.style.visibility = 'hidden';
    passwordRef.style.cssText =
      'border-color: #f21b3f; background-color: #ffc4c3';
  } else {
    passwordRef.style.cssText =
      'border-color: #b3e9c7; background-color: #f0fff1';
  }
});

submitBtn.addEventListener('mouseover', () => {
  if (!isUsernameValid() || !isPasswordValid()) {
    let containerRect = document
      .querySelector('.container')
      .getBoundingClientRect();
    let sunmitRect = submitBtn.getBoundingClientRect();
    let offset = sunmitRect.left - containerRect.left;
    if (offset <= 100) {
      submitBtn.style.transform = 'translateX(16.25em)';
    } else {
      submitBtn.style.transform = 'translateX(0)';
    }
  }
});

submitBtn.addEventListener('click', () => {
  messageRef.style.visibility = 'visible';
});
