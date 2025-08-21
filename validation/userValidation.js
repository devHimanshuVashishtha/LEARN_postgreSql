exports.validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

exports.validatePhone = (phone) => {
  return /^\d{10}$/.test(phone);
};

exports.validatePassword = (password) => {
   return typeof password === "string" && password.length >= 6;
};
