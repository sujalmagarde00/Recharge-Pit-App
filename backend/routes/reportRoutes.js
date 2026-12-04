const express = require("express");

const router = express.Router();

const db = require("../db");

const PDFDocument = require("pdfkit");

const fs = require("fs");



/* SAVE REPORT */

router.post("/save-report",

async (req,res)=>{

    try{

        const {

            user_id,

            report_type,

            latitude,

            longitude,

            result

        } = req.body;

        await db.query(

            `INSERT INTO reports

            (user_id,report_type,latitude,longitude,result)

            VALUES (?,?,?,?,?)`,

            [

                user_id,

                report_type,

                latitude,

                longitude,

                JSON.stringify(result)

            ]

        );

        res.json({

            success:true,

            message:"Report Saved"

        });

    }catch(error){

        console.log(error);

    }

});



/* GET HISTORY */

router.get("/history/:id",

async(req,res)=>{

    try{

        const [data] = await db.query(

            `SELECT * FROM reports

            WHERE user_id=? 

            ORDER BY id DESC`,

            [req.params.id]

        );

        res.json(data);

    }catch(error){

        console.log(error);

    }

});



/* DOWNLOAD PDF REPORT */

router.get("/download/:id",

async(req,res)=>{

    try{

        const [rows] = await db.query(

            `SELECT * FROM reports

            WHERE id=?`,

            [req.params.id]

        );

        const report = rows[0];

        const doc = new PDFDocument();

        const fileName =

        `report-${report.id}.pdf`;

        res.setHeader(

            "Content-Type",

            "application/pdf"

        );

        res.setHeader(

            "Content-Disposition",

            `attachment; filename=${fileName}`

        );

        doc.pipe(res);

        doc.fontSize(24)

        .text("Recharge Pit Report");

        doc.moveDown();

        doc.fontSize(16)

        .text(`Report Type: ${report.report_type}`);

        doc.text(`Latitude: ${report.latitude}`);

        doc.text(`Longitude: ${report.longitude}`);

        doc.moveDown();

        doc.text("Result:");

        doc.moveDown();

        doc.fontSize(12)

        .text(report.result);

        doc.end();

    }catch(error){

        console.log(error);

    }

});



module.exports = router;