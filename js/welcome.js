import { elements } from './elements.js';
let currentUser = JSON.parse(localStorage.getItem('currentUser'));

const { firstName, isLoggedIn } = currentUser;

const { welcomeMsg, logoutBtn } = elements.welcome;

welcomeMsg.innerHTML = `<h1>Welcome Mr ${firstName}</h1>`;

if (isLoggedIn) {
  console.log(location.pathname);
}

logoutBtn.addEventListener('click', function () {
  confirm('are you sure?') && localStorage.removeItem('currentUser'),
    (location.pathname = '/login.html');
});
