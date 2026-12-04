const express = require("express");

const router = express.Router();

const db = require("../db");

router.post("/save", (req, res) => {

    const {

        latitude,
        longitude,
        yearlyRainfall,
        elevation,
        soilType,
        waterAbsorption,
        advantages,
        rechargeSuitability,
        color,
        farming,
        drainage,
        pitSuggestion

    } = req.body;

    db.query(

        `INSERT INTO soil_reports
        (
            latitude,
            longitude,
            yearly_rainfall,
            elevation,
            soil_type,
            water_absorption,
            advantages,
            recharge_suitability,
            soil_color,
            farming,
            drainage,
            pit_suggestion
        )
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,

        [

            latitude,
            longitude,
            yearlyRainfall,
            elevation,
            soilType,
            waterAbsorption,
            advantages,
            rechargeSuitability,
            color,
            farming,
            drainage,
            pitSuggestion

        ],

        (err) => {

            if (err)
                return res.status(500).json(err);

            res.json({
                message:
                    "Soil Report Saved"
            });

        }

    );

});

module.exports = router;