const { findUser } = require('../models/user');

exports.login = async  (req, res) => {
  const { email, password } = req.body;
  const user = await findUser(email);

  if (!user || user.password !== password) {
    return res.status(401).json({ message: 'Invalid credentialssssss' });
  }
  // Normally, you would generate a JWT token here
  res.json({ message: 'Login successful', user: { id: user.id, email: user.email } });
};
