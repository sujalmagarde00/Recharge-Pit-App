import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import api from "../api";

function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({

    name: "",

    email: "",

    password: ""

  });

  const handleRegister = async () => {

    try {

      await api.post(

        "/auth/register",

        form

      );

      alert("Registration Successful");

      navigate("/");

    } catch (error) {

      alert("Registration Failed");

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

        .container{
          width:100%;
          height:100vh;
          display:flex;
          justify-content:center;
          align-items:center;
          background:#dbeafe;
        }

        .box{
          width:400px;
          background:white;
          padding:30px;
          border-radius:10px;
          box-shadow:0 5px 20px rgba(0,0,0,0.1);
        }

        .title{
          text-align:center;
          margin-bottom:20px;
          color:#2563eb;
        }

        .input{
          width:100%;
          padding:12px;
          margin-top:15px;
          border:1px solid #ccc;
          border-radius:5px;
        }

        .btn{
          width:100%;
          padding:12px;
          margin-top:20px;
          border:none;
          background:#2563eb;
          color:white;
          border-radius:5px;
          cursor:pointer;
        }

        .link{
          margin-top:15px;
          text-align:center;
        }

      `}</style>

      <div className="container">

        <div className="box">

          <h1 className="title">
            Register
          </h1>

          <input
            className="input"
            type="text"
            placeholder="Enter Name"
            onChange={(e)=>
              setForm({
                ...form,
                name:e.target.value
              })
            }
          />

          <input
            className="input"
            type="email"
            placeholder="Enter Email"
            onChange={(e)=>
              setForm({
                ...form,
                email:e.target.value
              })
            }
          />

          <input
            className="input"
            type="password"
            placeholder="Enter Password"
            onChange={(e)=>
              setForm({
                ...form,
                password:e.target.value
              })
            }
          />

          <button
            className="btn"
            onClick={handleRegister}
          >
            Register
          </button>

          <div className="link">

            Already have account?

            <Link to="/">
              Login
            </Link>

          </div>

        </div>

      </div>

    </>
  );
}

export default Register;