import authService from '../services/authService.js';

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error('All fields are required');
  }

  const result = await authService.register({ name, email, password });
  res.status(201).json(result);
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error('Email and password are required');
  }

  const result = await authService.login({ email, password });
  res.status(200).json(result);
};
