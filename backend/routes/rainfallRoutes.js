const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/save", (req, res) => {

    const {

        latitude,
        longitude,
        yearlyRainfall,
        futureAverage,
        rechargeSuitability

    } = req.body;

    db.query(

        `INSERT INTO rainfall_reports
        (
            latitude,
            longitude,
            yearly_rainfall,
            future_average,
            recharge_suitability
        )
        VALUES (?,?,?,?,?)`,

        [

            latitude,
            longitude,
            yearlyRainfall,
            futureAverage,
            rechargeSuitability

        ],

        (err, result) => {

            if (err)
                return res.status(500).json(err);

            res.json({
                message:
                    "Rainfall Report Saved"
            });

        }

    );

});

module.exports = router;