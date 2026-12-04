const express = require("express");

const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const reportRoutes = require("./routes/reportRoutes");
const weatherRoutes = require("./routes/weatherRoutes");
const slopeRoutes = require("./routes/slopeRoutes");
const rainfallRoutes = require("./routes/rainfallRoutes");
const waterFlowRoutes = require("./routes/waterFlowRoutes");
const rechargePitRoutes = require("./routes/rechargePitRoutes");
const soilRoutes = require("./routes/soilRoutes");
const groundwaterRoutes = require("./routes/groundwaterRoutes");







const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/weather", weatherRoutes);
app.use("/api/slope", slopeRoutes);
app.use("/api/rainfall", rainfallRoutes);
app.use("/api/waterflow", waterFlowRoutes);
app.use("/api/rechargepit", rechargePitRoutes);
app.use("/api/soil", soilRoutes);
app.use("/api/groundwater", groundwaterRoutes);


app.listen(5000, () => {

  console.log("Server Running On Port 5000");

});