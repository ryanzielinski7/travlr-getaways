const mongoose = require('mongoose');
const User = mongoose.model('users');

const register = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'All fields required' });
  }

  const user = new User({ name, email });
  user.setPassword(password);
  await user.save();

  res.status(200).json({ token: user.generateJwt() });
};

const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'All fields required' });
  }

  const user = await User.findOne({ email });
  if (!user || !user.validPassword(password)) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  res.status(200).json({ token: user.generateJwt() });
};

module.exports = { register, login };
