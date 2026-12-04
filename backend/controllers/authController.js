const db = require("../config/db");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

exports.register = async (req,res)=>{

  try{

    const {

      name,

      email,

      password

    } = req.body;

    const hashPassword = await bcrypt.hash(password,10);

    db.query(

      "INSERT INTO users(name,email,password) VALUES(?,?,?)",

      [name,email,hashPassword],

      (err,result)=>{

        if(err){

          return res.status(500).json(err);

        }

        res.json({

          success:true,

          message:"Registration Successful"

        });

      }

    );

  }catch(error){

    res.status(500).json(error);

  }

};

exports.login = (req,res)=>{

  try{

    const {

      email,

      password

    } = req.body;

    db.query(

      "SELECT * FROM users WHERE email=?",

      [email],

      async (err,result)=>{

        if(err){

          return res.status(500).json(err);

        }

        if(result.length===0){

          return res.json({

            success:false,

            message:"User Not Found"

          });

        }

        const validPassword = await bcrypt.compare(

          password,

          result[0].password

        );

        if(!validPassword){

          return res.json({

            success:false,

            message:"Invalid Password"

          });

        }

        const token = jwt.sign(

          {

            id:result[0].id

          },

          "secretkey"

        );

        res.json({

          success:true,

          token

        });

      }

    );

  }catch(error){

    res.status(500).json(error);

  }

};