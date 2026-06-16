const User = require('../models/User');
const generateToken = require('../utils/generateToken');

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ error: 'Usuário já cadastrado com este e-mail' });
    }

    const user = await User.create({
      name,
      email,
      password,
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ error: 'Dados do usuário inválidos' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro no servidor ao registrar usuário' });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ error: 'E-mail ou senha inválidos' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro no servidor ao tentar fazer login' });
  }
};

const getUserProfile = async (req, res) => {
  try {

    const user = await User.findById(req.user._id);

    if (user) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      });
    } else {
      res.status(404).json({ error: 'Usuário não encontrado' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro no servidor ao buscar perfil' });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
};
