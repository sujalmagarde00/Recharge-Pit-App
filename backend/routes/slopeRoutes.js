const express = require("express");
const router = express.Router();

const db = require("../db");

/* SAVE REPORT */

router.post("/save", async (req, res) => {

    try {

        await db.query(

            `INSERT INTO slope_reports
        (
            latitude,
            longitude,
            center_elevation,
            north_elevation,
            south_elevation,
            east_elevation,
            west_elevation,
            flow_direction,
            slope_percent
        )
        VALUES(?,?,?,?,?,?,?,?,?)`,

            [

                req.body.latitude,
                req.body.longitude,

                req.body.centerElevation,
                req.body.northElevation,
                req.body.southElevation,
                req.body.eastElevation,
                req.body.westElevation,

                req.body.flowDirection,
                req.body.slopePercent

            ]

        );

        res.json({
            success: true
        });

    } catch (error) {

        console.log(error);

    }

});

module.exports = router;