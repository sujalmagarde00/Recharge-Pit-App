const express = require("express");

const router = express.Router();

const {

  calculateRecharge

} = require("../controllers/rechargeController");

router.post("/", calculateRecharge);

module.exports = router;