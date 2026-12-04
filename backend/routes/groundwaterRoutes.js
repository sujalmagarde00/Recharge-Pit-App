const express = require("express");
const router = express.Router();
const db = require("../config/db"); // mysql connection

router.post("/save", async (req, res) => {
    try {
        const {
            latitude,
            longitude,
            yearlyRainfall,
            elevation,
            soilType,
            waterAbsorption,
            groundwaterDepth,
            groundwaterStatus,
            rechargePotential,
            pitSuggestion,
        } = req.body;

        const sql = `
      INSERT INTO groundwater_reports
      (
        latitude,
        longitude,
        yearlyRainfall,
        elevation,
        soilType,
        waterAbsorption,
        groundwaterDepth,
        groundwaterStatus,
        rechargePotential,
        pitSuggestion
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

        db.query(
            sql,
            [
                latitude,
                longitude,
                yearlyRainfall,
                elevation,
                soilType,
                waterAbsorption,
                groundwaterDepth,
                groundwaterStatus,
                rechargePotential,
                pitSuggestion,
            ],
            (err, result) => {
                if (err) {
                    console.log(err);
                    return res.status(500).json(err);
                }

                res.json({
                    success: true,
                    message: "Ground Water Saved",
                });
            }
        );
    } catch (err) {
        console.log(err);

        res.status(500).json({
            success: false,
            error: err.message,
        });
    }
});

module.exports = router;