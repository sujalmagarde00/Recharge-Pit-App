const mysql = require("mysql2");

const db = mysql.createConnection({

  host: "localhost",

  user: "root",

  password: "sujal9706",

  database: "recharge_app"

});

db.connect((err) => {

  if (err) {

    console.log(err);

  } else {

    console.log("MySQL Connected");

  }

});

module.exports = db;