import { elements } from './elements.js';
import {
  emailValidation,
  passwordValidation,
  checkPasswordMatching,
  checkInputValueisEmpty,
} from './validation.js';

const {
  user_firstName,
  user_SignupEmail,
  user_signupPassword,
  user_signupRepassword,
  signupBtn,
  togglePassword,
  showPassword,
  hidePassword,
  accountCreatedMessage,
  userExistMsg,
} = elements.signup;

export const registeredUsers =
  JSON.parse(localStorage.getItem('allUsers')) || [];

//* EventHandlers:
const firstNameValidation = _ => {
  let characterValue = user_firstName.value.length;
  user_firstName.classList.toggle('is-valid', characterValue >= 4);
  user_firstName.classList.toggle('is-invalid', characterValue < 4);
};

const isemailValid = _ => {
  let isValid = emailValidation(user_SignupEmail.value);
  user_SignupEmail.classList.toggle('is-valid', isValid);
  user_SignupEmail.classList.toggle('is-invalid', !isValid);
};

const isPasswordValid = _ => {
  user_signupPassword.classList.toggle(
    'is-valid',
    passwordValidation(user_signupPassword.value)
  );
  user_signupPassword.classList.toggle(
    'is-invalid',
    !passwordValidation(user_signupPassword.value)
  );
};

const checkMatchingPasswords = _ => {
  user_signupRepassword.classList.toggle(
    'is-valid',
    checkPasswordMatching(user_signupPassword, user_signupRepassword)
  );
  user_signupRepassword.classList.toggle(
    'is-invalid',
    !checkPasswordMatching(user_signupPassword, user_signupRepassword)
  );
};

export const toggleAlertMessage = _ => {
  let alertUi = document.querySelector('#alert-error');
  alertUi.classList.remove('d-none');
  const timerId = setTimeout(() => {
    alertUi.classList.add('d-none');
  }, 3000);
  return timerId;
};

const togglePasswordVisibility = _ => {
  if (user_signupPassword.type === 'password') {
    user_signupPassword.type = 'text';
    showPassword.classList.remove('d-none');
    hidePassword.classList.add('d-none');
  } else {
    user_signupPassword.type = 'password';
    showPassword.classList.add('d-none');
    hidePassword.classList.remove('d-none');
  }
};

const handleFormSubmission = _ => {
  const formFields = [
    user_firstName,
    user_SignupEmail,
    user_signupPassword,
    user_signupRepassword,
  ];

  const firstName = user_firstName.value;
  const email = user_SignupEmail.value;
  const password = user_signupPassword.value;

  let newUser = {
    firstName: firstName,
    email: email,
    password: password,
    isLoggedIn: false,
  };

  if (formFields.some(field => checkInputValueisEmpty(field.value))) {
    toggleAlertMessage();
    return;
  }

  formFields.forEach(field => {
    field.value = '';
    field.classList.remove('is-valid', 'is-invalid');
  });

  //* check if user already exists
  registeredUsers.some(existedUser => existedUser.email === email)
    ? (userExistMsg.classList.remove('d-none'),
      setTimeout(() => {
        userExistMsg.classList.add('d-none');
      }, 3000))
    : (pushUserToRegisteredUsersArray(newUser),
      saveAllRegisteredUsers(registeredUsers),
      accountCreatedMessage.classList.remove('d-none'),
      setTimeout(() => {
        accountCreatedMessage.classList.add('d-none');
      }, 3000));
};

const saveAllRegisteredUsers = array =>
  localStorage.setItem('allUsers', JSON.stringify(array));

const pushUserToRegisteredUsersArray = user => registeredUsers.push(user);

//* EventListeneres:
user_firstName?.addEventListener('change', firstNameValidation);
user_SignupEmail?.addEventListener('change', isemailValid);
user_signupPassword?.addEventListener('change', isPasswordValid);
user_signupRepassword?.addEventListener('change', checkMatchingPasswords);
signupBtn?.addEventListener('click', handleFormSubmission);
togglePassword?.addEventListener('click', togglePasswordVisibility);
