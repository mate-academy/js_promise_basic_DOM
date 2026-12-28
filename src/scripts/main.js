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

const onSuccess = () => {
    const message = document.createElement('div');
    message.className = 'message';
    message.textContent = 'Promise was resolved!';
    document.body.appendChild(message);
};

const onError = () => {
    const message = document.createElement('div');
    message.className = 'message error-message';
    message.textContent = 'Promise was rejected!';
    document.body.appendChild(message);
};

promise1.then(onSuccess, onError);
promise2.then(onSuccess, onError);