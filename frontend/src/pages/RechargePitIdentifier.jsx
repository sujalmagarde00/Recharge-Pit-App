import { useState } from "react";

import {

    MapContainer,

    TileLayer,

    Marker,

    Popup,

    Circle,

    Polyline,

    LayersControl,

    useMapEvents

} from "react-leaflet";

import "leaflet/dist/leaflet.css";

import L from "leaflet";

function RechargePitIdentifier() {

    const [position, setPosition] = useState([
        23.2599,
        77.4126
    ]);

    const [report, setReport] =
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
                       RAINFALL ANALYSIS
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
                       ELEVATION + FLOW
                    ========================= */

                    const northLat = lat + 0.018;

                    const southLat = lat - 0.018;

                    const eastLon = lon + 0.018;

                    const westLon = lon - 0.018;

                    const elevationResponse =
                        await fetch(

                            `https://api.open-meteo.com/v1/elevation?latitude=${northLat},${southLat},${lat},${lat}&longitude=${lon},${lon},${eastLon},${westLon}`

                        );

                    const elevationData =
                        await elevationResponse.json();

                    const elevations =
                        elevationData.elevation;

                    const north =
                        elevations[0];

                    const south =
                        elevations[1];

                    const east =
                        elevations[2];

                    const west =
                        elevations[3];

                    const directions = [

                        {
                            side: "North",
                            value: north
                        },

                        {
                            side: "South",
                            value: south
                        },

                        {
                            side: "East",
                            value: east
                        },

                        {
                            side: "West",
                            value: west
                        }

                    ];

                    directions.sort(
                        (a, b) => a.value - b.value
                    );

                    const flowDirection =
                        directions[0].side;

                    const highest =
                        Math.max(
                            north,
                            south,
                            east,
                            west
                        );

                    const lowest =
                        Math.min(
                            north,
                            south,
                            east,
                            west
                        );

                    const slopeDifference =
                        highest - lowest;

                    /* =========================
                       SOIL ESTIMATION
                    ========================= */

                    let soilType = "";

                    let absorption = "";

                    if (yearlyRainfall > 1200) {

                        soilType = "Clay Soil";

                        absorption = "Low";

                    } else if (
                        yearlyRainfall > 700
                    ) {

                        soilType = "Loamy Soil";

                        absorption = "Medium";

                    } else {

                        soilType = "Sandy Soil";

                        absorption = "High";

                    }

                    /* =========================
                       RECHARGE PIT LOGIC
                    ========================= */

                    let pitRecommendation = "";

                    let suitability = "";

                    if (

                        yearlyRainfall > 800 &&

                        slopeDifference < 80 &&

                        absorption !== "Low"

                    ) {

                        pitRecommendation =
                            "Recharge Pit Recommended";

                        suitability =
                            "Excellent";

                    } else if (

                        yearlyRainfall > 500

                    ) {

                        pitRecommendation =
                            "Recharge Pit Possible";

                        suitability =
                            "Moderate";

                    } else {

                        pitRecommendation =
                            "Recharge Pit Not Recommended";

                        suitability =
                            "Low";

                    }

                    /* =========================
                       WATER STORAGE ESTIMATION
                    ========================= */

                    const estimatedStorage =
                        (
                            yearlyRainfall * 0.8
                        ).toFixed(0);
                    const reportData = {

                        latitude: lat,

                        longitude: lon,

                        yearlyRainfall:
                            yearlyRainfall.toFixed(0),

                        soilType,

                        absorption,

                        flowDirection,

                        slopeDifference:
                            slopeDifference.toFixed(2),

                        pitRecommendation,

                        suitability,

                        estimatedStorage

                    };

                    setReport(reportData);

                    await fetch(
                        "http://localhost:5000/api/rechargepit/save",
                        {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json"
                            },
                            body: JSON.stringify(reportData)
                        }
                    );

                } catch (error) {

                    console.log(error);

                }

            }

        });

        return (

            <Marker
                position={position}
                icon={customIcon}
            >

                <Popup>

                    Selected Recharge Area

                </Popup>

            </Marker>

        );
    }

    /* FLOW LINE */
    const downloadReport = () => {

        if (!report) return;

        const reportText = `
RECHARGE PIT REPORT

Latitude: ${position[0]}
Longitude: ${position[1]}

Yearly Rainfall:
${report.yearlyRainfall} mm

Soil Type:
${report.soilType}

Water Absorption:
${report.absorption}

Flow Direction:
${report.flowDirection}

Slope Difference:
${report.slopeDifference} m

Estimated Water Storage:
${report.estimatedStorage} L

Recharge Suitability:
${report.suitability}

Pit Recommendation:
${report.pitRecommendation}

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
            "recharge-pit-report.txt";

        a.click();

        URL.revokeObjectURL(url);
    };

    const getFlowLine = () => {

        if (!report) return [];

        const lat = position[0];

        const lon = position[1];

        switch (report.flowDirection) {

            case "North":

                return [
                    [lat, lon],
                    [lat + 0.02, lon]
                ];

            case "South":

                return [
                    [lat, lon],
                    [lat - 0.02, lon]
                ];

            case "East":

                return [
                    [lat, lon],
                    [lat, lon + 0.02]
                ];

            case "West":

                return [
                    [lat, lon],
                    [lat, lon - 0.02]
                ];

            default:

                return [];
        }
    };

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
          padding:30px;
          border-radius:20px;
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
          font-size:22px;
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
                    Recharge Pit Identifier
                </h1>

                <p className="subtitle">
                    Select any location to analyze
                    rainfall, soil, slope and water flow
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

                        {/* 2 KM AREA */}

                        <Circle
                            center={position}
                            radius={2000}
                        />

                        {/* FLOW LINE */}

                        {
                            report && (

                                <Polyline
                                    positions={getFlowLine()}
                                />

                            )
                        }

                        <LocationMarker />

                    </MapContainer>

                </div>

                {/* REPORT */}

                {
                    report && (

                        <div className="report">

                            <h2>
                                Recharge Pit Analysis Report
                            </h2>

                            <div className="grid">

                                <div className="card">

                                    <h3>Yearly Rainfall</h3>

                                    <p>
                                        {report.yearlyRainfall} mm
                                    </p>

                                </div>

                                <div className="card">

                                    <h3>Soil Type</h3>

                                    <p>
                                        {report.soilType}
                                    </p>

                                </div>

                                <div className="card">

                                    <h3>Water Absorption</h3>

                                    <p>
                                        {report.absorption}
                                    </p>

                                </div>

                                <div className="card">

                                    <h3>Water Flow Direction</h3>

                                    <p>
                                        {report.flowDirection}
                                    </p>

                                </div>

                                <div className="card">

                                    <h3>Slope Difference</h3>

                                    <p>
                                        {report.slopeDifference} m
                                    </p>

                                </div>

                                <div className="card">

                                    <h3>Estimated Water Storage</h3>

                                    <p>
                                        {report.estimatedStorage} L
                                    </p>

                                </div>

                                <div className="card highlight">

                                    <h3>Recharge Suitability</h3>

                                    <p>
                                        {report.suitability}
                                    </p>

                                </div>

                                <div className="card highlight">

                                    <h3>Pit Recommendation</h3>

                                    <p>
                                        {report.pitRecommendation}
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

export default RechargePitIdentifier;