'use strict';

// write your code here

new Promise((resolve) => {
  document.querySelector('.logo').addEventListener('click', () => {
    resolve(true);
  });
}).then(() => {
  const div = document.createElement('div');

  div.classList.add('message');
  div.textContent = 'Promise was resolved!';

  document.body.append(div);
});

new Promise((resolve, reject) => {
  setTimeout(() => {
    reject(new Error('Promise was rejected!'));
  }, 3000);
}).catch(() => {
  const div = document.createElement('div');

  div.classList.add('message', 'error-message');

  div.textContent = 'Promise was rejected!';

  document.body.append(div);
});
