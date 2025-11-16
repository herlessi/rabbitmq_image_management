// import express from "express";
// import multer from "multer";
// import { send_image } from "../producer_send_image.js";
const express = require("express");
const multer = require("multer");
const { send_image } = require("../producers_and_consumers/producer_send_image.js");

const app = express()
const port = 3000

// Configuração do armazenamento
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "upload_service/original_img/"); // pasta onde a imagem será salva
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  }
});
const upload = multer({ storage });



//Rota para receber a imagem via upload
app.post('/upload', upload.single('image'), (req, res) => {
    console.log("Arquivo recebido:");
    console.log(req.file); // info do arquivo
    console.log('-------------------');
    
    send_image(req.file.path);

    res.json({
        message: "Upload realizado com sucesso!",
        file: req.file,
    });
})

app.listen(port, () => {
  console.log(`Upload service with RabbitMQ listening on port ${port}`)
})