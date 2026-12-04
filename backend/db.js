const mysql = require("mysql2");

const connection = mysql.createPool({

    host: "localhost",

    user: "root",

    password: "sujal9706",

    database: "recharge_app"

}).promise();

module.exports = connection;