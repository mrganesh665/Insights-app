const express = require("express");
const router = express.Router();
const { getReviews } = require("../controllers/reviewController");

router.get("/reviews", getReviews);

module.exports = router;
