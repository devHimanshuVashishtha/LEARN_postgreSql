exports.validateEmail = (email) => {
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

exports.validatePhone = (phone) => {
  /^\d{10}$/.test(phone);
};

exports.validatePassword = (password) => {
  typeof password === "string" && password.length >= 6;
};
