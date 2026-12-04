import { useEffect,useState } from "react";

function History(){

    const [reports,setReports] =

    useState([]);

    useEffect(()=>{

        fetch(

        "http://localhost:5000/api/reports/history/1"

        )

        .then(res=>res.json())

        .then(data=>setReports(data));

    },[]);

    return(

        <>

        <style>{`

            body{

                background:#f1f5f9;

                font-family:Arial;

            }

            .page{

                padding:30px;

            }

            .title{

                font-size:32px;

                margin-bottom:30px;

                color:#0f172a;

            }

            .grid{

                display:grid;

                gap:20px;

            }

            .card{

                background:white;

                padding:25px;

                border-radius:20px;

                box-shadow:0 5px 15px rgba(0,0,0,0.08);

            }

            .card h2{

                color:#2563eb;

                margin-bottom:10px;

            }

            .btn{

                margin-top:15px;

                padding:12px 20px;

                border:none;

                border-radius:10px;

                background:#2563eb;

                color:white;

                cursor:pointer;

            }

        `}</style>

        <div className="page">

            <h1 className="title">

                Analysis History

            </h1>

            <div className="grid">

                {

                    reports.map((item)=>(

                        <div className="card">

                            <h2>

                                {item.report_type}

                            </h2>

                            <p>

                                Latitude:

                                {item.latitude}

                            </p>

                            <p>

                                Longitude:

                                {item.longitude}

                            </p>

                            <p>

                                Date:

                                {item.created_at}

                            </p>

                            <button

                            className="btn"

                            onClick={()=>{

                                window.open(

                                `http://localhost:5000/api/reports/download/${item.id}`

                                )

                            }}

                            >

                                Download Report

                            </button>

                        </div>

                    ))

                }

            </div>

        </div>

        </>

    );

}

export default History;