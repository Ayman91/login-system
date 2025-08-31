export const elements = {
  login: {
    user_Email: document.querySelector('#loginEmail'),
    user_Password: document.querySelector('#loginPassword'),
    signinBtn: document.querySelector('#signinBtn'),
    togglePassword: document.querySelector('#loginPasswordToggle'),
    showPassword: document.querySelector('#showLoginPassword'),
    hidePassword: document.querySelector('#hideLoginPassword'),
    loginIcon: document.querySelector('#login-icon'),
    loginSpinner: document.querySelector('#loginSpinner'),
  },
  signup: {
    user_firstName: document.querySelector('#firstName'),
    user_SignupEmail: document.querySelector('#signupEmail'),
    user_signupPassword: document.querySelector('#signupPassword'),
    user_signupRepassword: document.querySelector('#repassword'),
    signupBtn: document.querySelector('#signupBtn'),
    togglePassword: document.querySelector('#signupPasswordToggle'),
    showPassword: document.querySelector('#showSignupPassword'),
    hidePassword: document.querySelector('#hideSignupPassword'),
    accountCreatedMessage: document.querySelector('#accountCreatedMessage'),
    userExistMsg: document.querySelector('#userExistWarning'),
  },
  welcome: {
    welcomeMsg: document.querySelector('#dynamic-content'),
    logoutBtn: document.querySelector('#logout'),
  },
};
