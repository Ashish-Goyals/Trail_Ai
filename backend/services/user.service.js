import userModel from '../models/user.model.js';

export const createUser = async ({email, password}) => {
  if (!email || !password) {
    throw new Error ('Email and password are required');
  }
  const existingUser = await userModel.findOne ({email});
  if (existingUser) {
    throw new Error ('Email is already in use');
  }

  const hashedPassword = await userModel.hashPassword (password);

  const user = await userModel.create ({
    email,
    password: hashedPassword,
  });

  return user;
};

export const loginUser = async ({email, password}) => {
  if (!email || !password) {
    throw new Error ('Email and password are required');
  }

  const user = await userModel.findOne ({email}).select ('+password');

  if (!user) {
    throw new Error ('Invalid email or password');
  }

  const isPasswordValid = await user.isValidPassword (password);

  if (!isPasswordValid) {
    throw new Error ('Invalid email or password');
  }

  return user;
};

export const getAllUsers = async ({userId}) => {
  const users = await userModel.find ({
    _id: {$ne: userId},
  });
  return users;
};

export default {createUser, loginUser, getAllUsers};
