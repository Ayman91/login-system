import { elements } from './elements.js';
import { checkInputValueisEmpty } from './validation.js';
import { registeredUsers, toggleAlertMessage } from './signup.js';

const {
  signinBtn,
  user_Email,
  user_Password,
  togglePassword,
  showPassword,
  hidePassword,
  loginIcon,
  loginSpinner,
} = elements.login;

const handleFormSubmission = () => {
  const formFields = [user_Email, user_Password];

  user_Email.classList.remove('is-invalid');
  user_Password.classList.remove('is-invalid');

  if (formFields.some(field => checkInputValueisEmpty(field.value))) {
    toggleAlertMessage();
    return;
  }

  const isEmailValid = checkUserEmail(user_Email.value);
  const isPasswordValid = checkUserPassword(user_Password.value);

  if (isEmailValid && isPasswordValid) {
    getCurrentUsr(user_Email.value);
    updateLocalStorage();
    loginIcon.classList.add('d-none');
    loginSpinner.classList.remove('d-none');

    setTimeout(() => {
      formFields.forEach(field => {
        field.value = '';
      });

      loginIcon.classList.remove('d-none');
      loginSpinner.classList.add('d-none');
      location.pathname = '/welcome.html';
    }, 3000);
  }
};

export const getCurrentUsr = usrEmail => {
  let currentUserIndx = registeredUsers.findIndex(
    user => user.email === usrEmail
  );
  registeredUsers[currentUserIndx].isLoggedIn = true;
  localStorage.setItem(
    'currentUser',
    JSON.stringify(registeredUsers[currentUserIndx])
  );
};

const updateLocalStorage = _ =>
  localStorage.setItem('allUsers', JSON.stringify(registeredUsers));

const togglePasswordVisibility = _ => {
  if (user_Password.type === 'password') {
    user_Password.type = 'text';
    showPassword.classList.remove('d-none');
    hidePassword.classList.add('d-none');
  } else {
    user_Password.type = 'password';
    showPassword.classList.add('d-none');
    hidePassword.classList.remove('d-none');
  }
};

const checkUserEmail = email => {
  const emailIsCorrect = registeredUsers.find(user => user.email === email);
  if (emailIsCorrect) {
    user_Email.classList.remove('is-invalid');
    return true;
  } else {
    user_Email.classList.add('is-invalid');
    return false;
  }
};

const checkUserPassword = password => {
  const passwordIsCorrect = registeredUsers.find(
    user => user.password === password
  );
  if (passwordIsCorrect) {
    user_Password.classList.remove('is-invalid');
    return true;
  } else {
    user_Password.classList.add('is-invalid');
    return false;
  }
};

//* EventListeners
signinBtn?.addEventListener('click', handleFormSubmission);
togglePassword?.addEventListener('click', togglePasswordVisibility);
