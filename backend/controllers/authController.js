const User = require("../models/User");


exports.login = async (req, res) => {
  try {
    const { email, password } = req.body || {};


    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }


    const user = await User.findOne({
      email: email.toLowerCase(),
    });
  

    if (!user || user.password !== password) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      data: {
        id: user._id,
         email: user.email,
      },
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
       success: false,
      message: "Server error during login.",
    });
  }
};