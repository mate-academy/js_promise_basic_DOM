'use strict';

const logo = document.querySelector('.logo');

const promise1 = new Promise((resolve) => {
  logo.addEventListener('click', () => {
    resolve();
  });
});

const promise2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject(new Error('Promise was rejected!'));
  }, 3000);
});

const createMessage = (text, isError = false) => {
  const message = document.createElement('div');

  message.className = isError ? 'message error-message' : 'message';
  message.textContent = text;

  document.body.append(message);
};

promise1.then(
  () => createMessage('Promise was resolved!', false),
  () => createMessage('Promise was rejected!', true),
);

promise2.then(
  () => createMessage('Promise was resolved!', false),
  () => createMessage('Promise was rejected!', true),
);
