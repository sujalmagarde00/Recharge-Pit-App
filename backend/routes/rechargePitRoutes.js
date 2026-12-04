const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/save", (req, res) => {

    const {
        latitude,
        longitude,
        yearlyRainfall,
        soilType,
        absorption,
        flowDirection,
        slopeDifference,
        pitRecommendation,
        suitability,
        estimatedStorage
    } = req.body;

    db.query(
        `INSERT INTO recharge_pit_reports
        (
            latitude,
            longitude,
            yearly_rainfall,
            soil_type,
            absorption,
            flow_direction,
            slope_difference,
            pit_recommendation,
            suitability,
            estimated_storage
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            latitude,
            longitude,
            yearlyRainfall,
            soilType,
            absorption,
            flowDirection,
            slopeDifference,
            pitRecommendation,
            suitability,
            estimatedStorage
        ],
        (err) => {

            if (err)
                return res.status(500).json(err);

            res.json({
                message:
                    "Recharge Pit Report Saved"
            });
        }
    );
});

module.exports = router;