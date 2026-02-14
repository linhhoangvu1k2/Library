const User = require('../models/user.model');

exports.getAllUsers = (req, res) => {
  User.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.getUserById = (req, res) => {
  User.getById(req.params.id, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    if (results.length === 0) return res.status(404).json({ message: "User not found" });
    res.json(results[0]);
  });
};

exports.createUser = (req, res) => {
  const newUser = req.body;
  User.create(newUser, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.status(201).json({ message: "User created", userId: result.insertId });
  });
};

exports.updateUser = (req, res) => {
  const id = req.params.id;
  const updateData = req.body;
  User.update(id, updateData, (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "User updated" });
  });
};

exports.deleteUser = (req, res) => {
  User.delete(req.params.id, (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "User deleted" });
  });
};
