const User = require("../models/user");

exports.getProfile = async (req, res) => {

  try {

    const user = await User.findById(req.user._id)
      .select("-password");

    res.status(200).json(user);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};

exports.updateProfile = async (req, res) => {

  try {

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    ).select("-password");

    res.status(200).json(updatedUser);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};

exports.deleteProfile = async (req, res) => {

  try {

    await User.findByIdAndDelete(req.user._id);

    res.status(200).json({
      message: "Profile deleted"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};