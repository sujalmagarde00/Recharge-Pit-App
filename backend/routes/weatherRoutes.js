const express = require("express");
const router = express.Router();

const db = require("../db");
const PDFDocument = require("pdfkit");

/* Save Weather Report */

router.post("/save", async (req, res) => {
  try {

    const {
      latitude,
      longitude,
      temperature,
      windspeed,
      weathercode
    } = req.body;

    await db.query(
      `INSERT INTO weather_reports
      (
        latitude,
        longitude,
        temperature,
        windspeed,
        weathercode
      )
      VALUES (?,?,?,?,?)`,
      [
        latitude,
        longitude,
        temperature,
        windspeed,
        weathercode
      ]
    );

    res.json({
      success: true,
      message: "Weather Report Saved"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false
    });

  }
});

/* Get History */

router.get("/history", async (req, res) => {

  const [rows] = await db.query(
    `SELECT * FROM weather_reports
     ORDER BY id DESC`
  );

  res.json(rows);

});

/* Download PDF */

router.get("/download/:id", async (req, res) => {

  const [rows] = await db.query(
    `SELECT * FROM weather_reports
     WHERE id=?`,
    [req.params.id]
  );

  const report = rows[0];

  const doc = new PDFDocument();

  res.setHeader(
    "Content-Type",
    "application/pdf"
  );

  res.setHeader(
    "Content-Disposition",
    `attachment; filename=weather-report-${report.id}.pdf`
  );

  doc.pipe(res);

  doc.fontSize(22)
     .text("Weather Analysis Report");

  doc.moveDown();

  doc.text(`Latitude : ${report.latitude}`);
  doc.text(`Longitude : ${report.longitude}`);
  doc.text(`Temperature : ${report.temperature} °C`);
  doc.text(`Wind Speed : ${report.windspeed} km/h`);
  doc.text(`Weather Code : ${report.weathercode}`);
  doc.text(`Date : ${report.created_at}`);

  doc.end();

});

module.exports = router;