const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");

const createUser = async (req, res) => {
  const { name, email, password, gender } = req.body;

  if (!name || !email || !password || !gender) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const newUser =  await userModel.create({
    name,
    email,
    password: await bcrypt.hash(password, 10),
    gender,
  });

  res.status(201).json({ message: "User created successfully", user: newUser });
};

const getAllUsers = async (req, res) => {
  const allUsers = await userModel.find();
  res
    .status(200)
    .json({ message: "All users fetched successfully", users: allUsers });
};

const getUserById = async (req, res) => {
  const { id } = req.params;
  const user = await userModel.findById(id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.status(200).json({ message: "User fetched successfully", user });
};

const updateUser = async (req, res) => {
  const { id } = req.params;
  const { name, email, password, gender } = req.body;

  const updatedUser = await userModel.findByIdAndUpdate(id, {
    name,
    email,
    password: await bcrypt.hash(password, 10),
    gender,
  });

  if (!updatedUser) {
    return res.status(404).json({ message: "User not found" });
  }

  res
    .status(200)
    .json({ message: "User updated successfully", user: updatedUser });
};

const deleteUser = async (req, res) => {
  const { id } = req.params;
  const deletedUser = await userModel.findByIdAndDelete(id);

  if (!deletedUser) {
    return res.status(404).json({ message: "User not found" });
  }

  res
    .status(200)
    .json({ message: "User deleted successfully", user: deletedUser });
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
