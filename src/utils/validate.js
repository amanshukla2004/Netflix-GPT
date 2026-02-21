export const checkValidData = (email, password) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const isEmailValid = emailRegex.test(email);
  const isPasswordValid = passwordRegex.test(password);

    if(!isEmailValid) return "Invalid email format";

    // we will make this better 
    if(!isPasswordValid) return "Password must include uppercase, lowercase, number, special character and be 8+ characters long "

    return null;

};
