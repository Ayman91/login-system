export const checkInputValueisEmpty = input => input === '';

export const emailValidation = email => {
  let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+.[a-zA-Z]{2,}$/;
  return regex.test(email);
};

export const passwordValidation = password => {
  //at least 8 chars, 1 number, 1 uppercase, 1 lowercase, 1 special char
  const regex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return regex.test(password);
};

export const checkPasswordMatching = (v1, v2) => {
  return v2.value === v1.value;
};
