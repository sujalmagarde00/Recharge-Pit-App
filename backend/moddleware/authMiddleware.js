const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {

  try {

    const token = req.headers.authorization;

    if (!token) {

      return res.json({

        success: false,

        message: "No Token Found"

      });

    }

    const verified = jwt.verify(

      token,

      "secretkey"

    );

    req.user = verified;

    next();

  } catch (error) {

    res.json({

      success: false,

      message: "Invalid Token"

    });

  }

};