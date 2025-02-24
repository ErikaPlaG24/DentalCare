const User = require('../models/user');

exports.createUser = async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).send(user);
  } catch (error) {
    res.status(400).send(error);
  }
};
exports.getUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const Users = await User.find()
      .skip((page - 1) * limit)
      .limit(parseInt(limit, 10));

    const totalUsers = await User.countDocuments();

    res.status(200).json({
      total: totalUsers,
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
      Users,
    });
  } catch (error) {
    next(error);
  }
};


exports.updateUser = async (req, res) => {
    try {
      const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.status(200).send(user);
    } catch (error) {
      res.status(404).send(error);
    }
  };
  
  exports.deleteUser = async (req, res) => {
    try {
      const user = await User.findByIdAndDelete(req.params.id);
      if (!user) {
        return res.status(404).send('User not found');
      }
      res.status(200).send();
    } catch (error) {
      res.status(404).send(error);
    }
  };

  
exports.getUserById = async (req, res) => {
  try {
    const users = await User.findById(req.params.id);
    res.status(200).send(users);
  } catch (error) {
    res.status(500).send(error);
  }
};