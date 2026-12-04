const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/save", (req, res) => {

    const {

        latitude,
        longitude,

        north,
        south,
        east,
        west,

        direction,
        flowSpeed,

        rechargePotential,

        slopeDifference

    } = req.body;

    db.query(

        `INSERT INTO water_flow_reports
        (
            latitude,
            longitude,
            north_elevation,
            south_elevation,
            east_elevation,
            west_elevation,
            flow_direction,
            flow_speed,
            recharge_potential,
            slope_difference
        )
        VALUES (?,?,?,?,?,?,?,?,?,?)`,

        [

            latitude,
            longitude,

            north,
            south,
            east,
            west,

            direction,
            flowSpeed,

            rechargePotential,

            slopeDifference

        ],

        (err, result) => {

            if (err)
                return res.status(500).json(err);

            res.json({
                message:
                    "Water Flow Saved"
            });

        }

    );

});

module.exports = router;