const Review = require("../models/Review");

exports.getReviews = async (req, res) => {
  try {

    const reviews = await Review.find().sort({ date: -1 });

    return res.status(200).json({
      success: true,
      count: reviews.length,
      data: reviews,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching reviews.",
    });

  }

};
