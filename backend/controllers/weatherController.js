exports.getWeather = async (req, res) => {

  try {

    res.json({

      city: "Bhopal",

      temperature: "30°C",

      humidity: "60%",

      rainfall: "45%",

      condition: "Cloudy"

    });

  } catch (error) {

    res.status(500).json(error);

  }

};