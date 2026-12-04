import { useNavigate } from "react-router-dom";

function Home() {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.removeItem("token");

        navigate("/");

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
          background:#f4f7fb;
        }

        .home{
          width:100%;
          min-height:100vh;
          background:#f4f7fb;
          padding-bottom:30px;
        }

        /* TOP HEADER */

        .top-section{
          width:100%;
          background:linear-gradient(
          135deg,
          #2563eb,
          #1e40af
          );
          padding:25px;
          border-bottom-left-radius:35px;
          border-bottom-right-radius:35px;
          position:relative;
          overflow:hidden;
          color:white;
        }

        .circle1{
          position:absolute;
          width:180px;
          height:180px;
          border-radius:50%;
          background:rgba(255,255,255,0.1);
          top:-70px;
          right:-40px;
        }

        .circle2{
          position:absolute;
          width:120px;
          height:120px;
          border-radius:50%;
          background:rgba(255,255,255,0.08);
          bottom:-30px;
          left:-20px;
        }

        .navbar{
          display:flex;
          justify-content:space-between;
          align-items:center;
          position:relative;
          z-index:2;
        }

        .logo{
          font-size:24px;
          font-weight:bold;
        }

        .logout-btn{
          border:none;
          background:white;
          color:#2563eb;
          padding:10px 18px;
          border-radius:12px;
          cursor:pointer;
          font-weight:bold;
        }

        .welcome{
          margin-top:35px;
          position:relative;
          z-index:2;
        }

        .welcome h1{
          font-size:32px;
          margin-bottom:10px;
        }

        .welcome p{
          color:#dbeafe;
          line-height:24px;
        }

        /* DASHBOARD CARD */

        .dashboard-card{
          width:90%;
          margin:auto;
          margin-top:-35px;
          background:white;
          border-radius:25px;
          padding:20px;
          box-shadow:0 10px 30px rgba(0,0,0,0.08);
          display:flex;
          justify-content:space-between;
          align-items:center;
          position:relative;
          z-index:5;
        }

        .dashboard-card h2{
          color:#0f172a;
          margin-bottom:8px;
        }

        .dashboard-card p{
          color:#64748b;
          font-size:14px;
        }

        .svg-icon{
          width:80px;
          height:80px;
        }

        /* TOOL SECTION */

        .tool-section{
          padding:25px;
          margin-top:20px;
        }

        .tool-title{
          font-size:24px;
          color:#0f172a;
          margin-bottom:20px;
          font-weight:bold;
        }

        .tool-grid{
          display:grid;
          grid-template-columns:
          repeat(2,1fr);
          gap:18px;
        }

        .tool-card{
          background:white;
          border-radius:25px;
          padding:20px;
          min-height:170px;
          box-shadow:0 5px 20px rgba(0,0,0,0.06);
          display:flex;
          flex-direction:column;
          align-items:center;
          justify-content:center;
          text-align:center;
          transition:0.3s;
          cursor:pointer;
        }

        .tool-card:hover{
          transform:translateY(-5px);
        }

        .tool-icon{
          width:70px;
          height:70px;
          margin-bottom:15px;
        }

        .tool-card h3{
          color:#0f172a;
          margin-bottom:8px;
          font-size:17px;
        }

        .tool-card p{
          color:#64748b;
          font-size:13px;
          line-height:20px;
        }

        .history-btn{
          width:100%;
          margin-top:25px;
          border:none;
          background:#2563eb;
          color:white;
          padding:16px;
          border-radius:18px;
          font-size:16px;
          font-weight:bold;
          cursor:pointer;
        }

      `}</style>

            <div className="home">

                {/* HEADER */}

                <div className="top-section">

                    <div className="circle1"></div>
                    <div className="circle2"></div>

                    <div className="navbar">

                        <div className="logo">
                            Recharge Pit App
                        </div>

                        <button
                            className="logout-btn"
                            onClick={logout}
                        >
                            Logout
                        </button>

                    </div>

                    <div className="welcome">

                        <h1>
                            Smart Water Analysis
                        </h1>

                        <p>
                            Analyze rainfall, groundwater,
                            soil, slope and recharge pit
                            locations using smart GIS tools.
                        </p>

                    </div>

                </div>

                {/* DASHBOARD CARD */}

                <div className="dashboard-card">

                    <div>

                        <h2>
                            Environmental Dashboard
                        </h2>

                        <p>
                            AI + GIS Based Analysis
                        </p>

                    </div>

                    <svg
                        className="svg-icon"
                        viewBox="0 0 200 200"
                    >

                        <circle
                            cx="100"
                            cy="100"
                            r="80"
                            fill="#DBEAFE"
                        />

                        <path
                            d="M60 120L90 80L120 110L145 70"
                            stroke="#2563EB"
                            strokeWidth="10"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />

                    </svg>

                </div>

                {/* TOOLS */}

                <div className="tool-section">

                    <h2 className="tool-title">
                        Analysis Tools
                    </h2>

                    <div className="tool-grid">

                        {/* WEATHER */}

                        <div
                            className="tool-card"
                            onClick={() => navigate("/weather")}
                        >

                            <svg
                                className="tool-icon"
                                viewBox="0 0 100 100"
                            >
                                <circle
                                    cx="50"
                                    cy="50"
                                    r="30"
                                    fill="#facc15"
                                />
                            </svg>

                            <h3>
                                Weather
                            </h3>

                            <p>
                                Live weather analysis
                            </p>

                        </div>

                        {/* SLOPE */}

                        <div
                            className="tool-card"
                            onClick={() => navigate("/slopedirection")}
                        >

                            <svg
                                className="tool-icon"
                                viewBox="0 0 100 100"
                            >

                                <polygon
                                    points="20,80 50,30 80,80"
                                    fill="#60a5fa"
                                />

                            </svg>

                            <h3>
                                Slope Analysis
                            </h3>

                            <p>
                                Detect slope direction
                            </p>

                        </div>

                        {/* RAINFALL */}

                        <div
                            className="tool-card"
                            onClick={() => navigate("/rainfall")}
                        >

                            <svg
                                className="tool-icon"
                                viewBox="0 0 100 100"
                            >

                                <path
                                    d="M50 20C35 40 25 55 25 70C25 84 36 95 50 95C64 95 75 84 75 70C75 55 65 40 50 20Z"
                                    fill="#38bdf8"
                                />

                            </svg>

                            <h3>
                                Rainfall
                            </h3>

                            <p>
                                Rainfall prediction
                            </p>

                        </div>

                        {/* FLOW */}

                        <div
                            className="tool-card"
                            onClick={() => navigate("/waterflowdirection")}
                        >

                            <svg
                                className="tool-icon"
                                viewBox="0 0 100 100"
                            >

                                <path
                                    d="M20 50H70"
                                    stroke="#2563eb"
                                    strokeWidth="10"
                                />

                                <polygon
                                    points="70,35 90,50 70,65"
                                    fill="#2563eb"
                                />

                            </svg>

                            <h3>
                                Water Flow
                            </h3>

                            <p>
                                Water direction analysis
                            </p>

                        </div>

                        {/* RECHARGE */}

                        <div
                            className="tool-card"
                            onClick={() => navigate("/recharge-pit")}
                        >

                            <svg
                                className="tool-icon"
                                viewBox="0 0 100 100"
                            >

                                <circle
                                    cx="50"
                                    cy="50"
                                    r="35"
                                    fill="#4ade80"
                                />

                            </svg>

                            <h3>
                                Recharge Pit
                            </h3>

                            <p>
                                Pit suitability prediction
                            </p>

                        </div>

                        {/* SOIL */}

                        <div
                            className="tool-card"
                            onClick={() => navigate("/soil-analysis")}
                        >

                            <svg
                                className="tool-icon"
                                viewBox="0 0 100 100"
                            >

                                <ellipse
                                    cx="50"
                                    cy="60"
                                    rx="30"
                                    ry="20"
                                    fill="#a16207"
                                />

                            </svg>

                            <h3>
                                Soil Analysis
                            </h3>

                            <p>
                                Soil type detection
                            </p>

                        </div>

                        {/* GROUND WATER */}

                        <div
                            className="tool-card"
                            onClick={() => navigate("/ground-water-level")}
                        >

                            <svg
                                className="tool-icon"
                                viewBox="0 0 100 100"
                            >

                                <path
                                    d="M20 70Q50 20 80 70"
                                    stroke="#0ea5e9"
                                    strokeWidth="10"
                                    fill="none"
                                />

                            </svg>

                            <h3>
                                Groundwater
                            </h3>

                            <p>
                                Groundwater level analysis
                            </p>

                        </div>

                        {/* HISTORY */}

                        <div
                            className="tool-card"
                            onClick={() => navigate("/history")}
                        >

                            <svg
                                className="tool-icon"
                                viewBox="0 0 100 100"
                            >

                                <circle
                                    cx="50"
                                    cy="50"
                                    r="35"
                                    fill="#c4b5fd"
                                />

                            </svg>

                            <h3>
                                History
                            </h3>

                            <p>
                                Previous analysis reports
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </>
    );
}

export default Home;