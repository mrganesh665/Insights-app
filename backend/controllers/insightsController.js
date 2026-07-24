const Insights = require("../models/Insights");


exports.getInsights = async (req, res) => {
  try {
    const insights = await Insights.findOne().sort({ createdAt: -1 });

    
    if (!insights) {
      return res.status(404).json({
        success: false,
        message: "No insights record found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: insights,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching insights.",
    });
  }
};
