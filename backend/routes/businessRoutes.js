const express = require("express");
const router = express.Router();
const { getBusiness } = require("../controllers/businessController");

router.get("/business", getBusiness);

module.exports = router;
