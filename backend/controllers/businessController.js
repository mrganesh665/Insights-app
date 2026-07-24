const Business = require("../models/Business");


exports.getBusiness = async (req, res) => {
  try {
    const business = await Business.findOne();
    if (!business) {
      return res.status(404).json({
        success: false,
        message: "No business record found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: business,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching business details.",
    });
  }
  
};
