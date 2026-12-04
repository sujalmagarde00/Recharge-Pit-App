import { useState } from "react";

import {

    MapContainer,

    TileLayer,

    Marker,

    Popup,

    Circle,

    LayersControl,

    useMapEvents

} from "react-leaflet";

import "leaflet/dist/leaflet.css";

import L from "leaflet";

function GroundWaterLevel() {

    const [position, setPosition] = useState([
        23.2599,
        77.4126
    ]);

    const [groundwater, setGroundwater] =
        useState(null);

    const customIcon = new L.Icon({

        iconUrl:
            "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",

        iconSize: [25, 41]

    });

    function LocationMarker() {

        useMapEvents({

            async click(e) {

                const lat = e.latlng.lat;

                const lon = e.latlng.lng;

                setPosition([lat, lon]);

                try {

                    /* =========================
                       YEARLY RAINFALL
                    ========================= */

                    const rainResponse =
                        await fetch(

                            `https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}&start_date=2025-01-01&end_date=2025-12-31&daily=rain_sum&timezone=auto`

                        );

                    const rainData =
                        await rainResponse.json();

                    let yearlyRainfall = 0;

                    if (
                        rainData.daily &&
                        rainData.daily.rain_sum
                    ) {

                        yearlyRainfall =
                            rainData.daily.rain_sum.reduce(

                                (a, b) => a + b,

                                0

                            );

                    }

                    /* =========================
                       ELEVATION
                    ========================= */

                    const elevationResponse =
                        await fetch(

                            `https://api.open-meteo.com/v1/elevation?latitude=${lat}&longitude=${lon}`

                        );

                    const elevationData =
                        await elevationResponse.json();

                    const elevation =
                        Array.isArray(
                            elevationData?.elevation
                        )
                            ? elevationData.elevation[0]
                            : elevationData?.elevation || 0;

                    /* =========================
                       SOIL ESTIMATION
                    ========================= */

                    let soilType = "";

                    let waterAbsorption = "";

                    if (yearlyRainfall < 500) {

                        soilType = "Sandy Soil";

                        waterAbsorption = "High";

                    } else if (
                        yearlyRainfall <= 1200
                    ) {

                        soilType = "Loamy Soil";

                        waterAbsorption = "Medium";

                    } else {

                        soilType = "Clay Soil";

                        waterAbsorption = "Low";

                    }

                    /* =========================
                       GROUND WATER ESTIMATION
                    ========================= */

                    let groundwaterDepth = 0;

                    if (
                        soilType === "Sandy Soil"
                    ) {

                        groundwaterDepth =
                            15 + (elevation / 100);

                    } else if (
                        soilType === "Loamy Soil"
                    ) {

                        groundwaterDepth =
                            8 + (elevation / 150);

                    } else {

                        groundwaterDepth =
                            4 + (elevation / 200);

                    }

                    groundwaterDepth =
                        groundwaterDepth.toFixed(1);

                    /* =========================
                       WATER AVAILABILITY
                    ========================= */

                    let groundwaterStatus = "";

                    let rechargePotential = "";

                    if (groundwaterDepth <= 5) {

                        groundwaterStatus =
                            "Very High";

                        rechargePotential =
                            "Excellent";

                    } else if (
                        groundwaterDepth <= 10
                    ) {

                        groundwaterStatus =
                            "Moderate";

                        rechargePotential =
                            "Good";

                    } else {

                        groundwaterStatus =
                            "Low";

                        rechargePotential =
                            "Needs Recharge Pit";

                    }

                    /* =========================
                       PIT RECOMMENDATION
                    ========================= */

                    let pitSuggestion = "";

                    if (
                        groundwaterDepth > 10
                    ) {

                        pitSuggestion =
                            "Recharge Pit Highly Recommended";

                    } else if (
                        groundwaterDepth > 5
                    ) {

                        pitSuggestion =
                            "Recharge Pit Recommended";

                    } else {

                        pitSuggestion =
                            "Recharge Pit Optional";

                    }
                    const reportData = {
                        latitude: lat,
                        longitude: lon,
                        yearlyRainfall:
                            yearlyRainfall.toFixed(0),
                        elevation,
                        soilType,
                        waterAbsorption,
                        groundwaterDepth,
                        groundwaterStatus,
                        rechargePotential,
                        pitSuggestion
                    };

                    setGroundwater(reportData);
                    try {
                        await fetch(
                            "http://localhost:5000/api/groundwater/save",
                            {
                                method: "POST",
                                headers: {
                                    "Content-Type":
                                        "application/json"
                                },
                                body: JSON.stringify(
                                    reportData
                                )
                            }
                        );
                    } catch (err) {
                        console.log(
                            "Save API Error:",
                            err
                        );
                    }

                    setGroundwater({

                        yearlyRainfall:
                            yearlyRainfall.toFixed(0),

                        elevation,

                        soilType,

                        waterAbsorption,

                        groundwaterDepth,

                        groundwaterStatus,

                        rechargePotential,

                        pitSuggestion

                    });

                } catch (error) {

                    console.log(error);

                }

            }


        });

        const downloadReport = () => {
            if (!groundwater) return;

            const reportText = `
GROUND WATER ANALYSIS REPORT

Latitude: ${position[0]}
Longitude: ${position[1]}

Ground Water Depth:
${groundwater.groundwaterDepth} m

Ground Water Status:
${groundwater.groundwaterStatus}

Yearly Rainfall:
${groundwater.yearlyRainfall} mm

Soil Type:
${groundwater.soilType}

Water Absorption:
${groundwater.waterAbsorption}

Elevation:
${groundwater.elevation} m

Recharge Potential:
${groundwater.rechargePotential}

Pit Suggestion:
${groundwater.pitSuggestion}

Generated By:
Recharge Pit App
`;

            const blob = new Blob(
                [reportText],
                { type: "text/plain" }
            );

            const url =
                URL.createObjectURL(blob);

            const a =
                document.createElement("a");

            a.href = url;
            a.download =
                "groundwater-report.txt";

            a.click();

            URL.revokeObjectURL(url);
        };



        return (

            <Marker
                position={position}
                icon={customIcon}
            >

                <Popup>

                    Selected Groundwater Area

                </Popup>

            </Marker>

        );
    }

    return (
        <>

            <style>{`

        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
          font-family:Arial;
        }

        body{
          background:#f1f5f9;
        }

        .page{
          width:100%;
          min-height:100vh;
          padding:30px;
        }

        .title{
          font-size:34px;
          color:#0f172a;
          margin-bottom:10px;
        }

        .subtitle{
          color:#64748b;
          margin-bottom:25px;
        }

        .map-box{
          width:100%;
          height:600px;
          border-radius:20px;
          overflow:hidden;
          border:3px solid #cbd5e1;
          box-shadow:0 5px 15px rgba(0,0,0,0.1);
        }

        .report{
          width:100%;
          margin-top:30px;
          background:white;
          border-radius:20px;
          padding:30px;
          box-shadow:0 5px 15px rgba(0,0,0,0.08);
        }

        .grid{
          display:grid;
          grid-template-columns:
          repeat(auto-fit,minmax(240px,1fr));
          gap:20px;
          margin-top:20px;
        }

        .card{
          background:#eff6ff;
          padding:20px;
          border-radius:15px;
        }

        .card h3{
          color:#2563eb;
          margin-bottom:10px;
        }

        .card p{
          font-size:20px;
          font-weight:bold;
          color:#0f172a;
        }

        .highlight{
          background:#dcfce7;
        }

        .highlight h3{
          color:#166534;
        }
        
.download-btn{
  margin-top:25px;
  padding:12px 20px;
  border:none;
  border-radius:10px;
  background:#16a34a;
  color:white;
  cursor:pointer;
  font-size:16px;
}

.download-btn:hover{
  background:#15803d;
}



      `}</style>

            <div className="page">

                <h1 className="title">
                    Ground Water Level Analysis
                </h1>

                <p className="subtitle">
                    Click any location to analyze
                    groundwater level and recharge
                </p>

                {/* MAP */}

                <div className="map-box">

                    <MapContainer
                        center={position}
                        zoom={12}
                        style={{
                            height: "100%",
                            width: "100%"
                        }}
                    >

                        <LayersControl position="topright">

                            {/* NORMAL */}

                            <LayersControl.BaseLayer
                                checked
                                name="Normal"
                            >

                                <TileLayer
                                    attribution='&copy; OpenStreetMap'
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                />

                            </LayersControl.BaseLayer>

                            {/* SATELLITE */}

                            <LayersControl.BaseLayer
                                name="Satellite"
                            >

                                <TileLayer
                                    attribution='&copy; Esri'
                                    url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                                />

                            </LayersControl.BaseLayer>

                            {/* TERRAIN */}

                            <LayersControl.BaseLayer
                                name="Terrain"
                            >

                                <TileLayer
                                    attribution='&copy; OpenTopoMap'
                                    url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
                                />

                            </LayersControl.BaseLayer>

                        </LayersControl>

                        {/* ANALYSIS AREA */}

                        <Circle
                            center={position}
                            radius={2000}
                        />

                        <LocationMarker />

                    </MapContainer>

                </div>

                {/* REPORT */}

                {
                    groundwater && (

                        <div className="report">

                            <h2>
                                Ground Water Report
                            </h2>

                            <div className="grid">

                                <div className="card">

                                    <h3>Ground Water Depth</h3>

                                    <p>
                                        {groundwater.groundwaterDepth} m
                                    </p>

                                </div>

                                <div className="card">

                                    <h3>Ground Water Status</h3>

                                    <p>
                                        {groundwater.groundwaterStatus}
                                    </p>

                                </div>

                                <div className="card">

                                    <h3>Yearly Rainfall</h3>

                                    <p>
                                        {groundwater.yearlyRainfall} mm
                                    </p>

                                </div>

                                <div className="card">

                                    <h3>Soil Type</h3>

                                    <p>
                                        {groundwater.soilType}
                                    </p>

                                </div>

                                <div className="card">

                                    <h3>Water Absorption</h3>

                                    <p>
                                        {groundwater.waterAbsorption}
                                    </p>

                                </div>

                                <div className="card">

                                    <h3>Elevation</h3>

                                    <p>
                                        {groundwater.elevation} m
                                    </p>

                                </div>

                                <div className="card highlight">

                                    <h3>Recharge Potential</h3>

                                    <p>
                                        {groundwater.rechargePotential}
                                    </p>

                                </div>

                                <div className="card highlight">

                                    <h3>Pit Suggestion</h3>

                                    <p>
                                        {groundwater.pitSuggestion}
                                    </p>

                                </div>
                                <button
                                    className="download-btn"
                                    onClick={downloadReport}
                                >
                                    Download Report
                                </button>
                            </div>

                        </div>

                    )
                }

            </div>

        </>
    );
}

export default GroundWaterLevel;