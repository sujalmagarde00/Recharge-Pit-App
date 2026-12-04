const db = require("../config/db");

exports.calculateRecharge = async (req, res) => {

  try {

    const {

      user_id,

      location,

      rainfall,

      slope,

      soil_type

    } = req.body;

    let rechargeScore = 0;

    if (rainfall > 100) {

      rechargeScore += 40;

    } else {

      rechargeScore += 20;

    }

    if (slope < 5) {

      rechargeScore += 30;

    } else {

      rechargeScore += 10;

    }

    if (soil_type === "Sandy") {

      rechargeScore += 30;

    } else {

      rechargeScore += 15;

    }

    let suitability = "";

    if (rechargeScore >= 80) {

      suitability = "Excellent";

    } else if (rechargeScore >= 60) {

      suitability = "Good";

    } else {

      suitability = "Average";

    }

    db.query(

      `INSERT INTO recharge_results
      (user_id,location,suitability,recharge_score,recommendation)
      VALUES(?,?,?,?,?)`,

      [

        user_id,

        location,

        suitability,

        rechargeScore,

        "Suitable for Recharge Pit"

      ],

      (err, result) => {

        if (err) {

          return res.status(500).json(err);

        }

        res.json({

          success: true,

          recharge_score: rechargeScore,

          suitability

        });

      }

    );

  } catch (error) {

    res.status(500).json(error);

  }

};