require("dotenv").config();

const express = require("express");
const cors = require("cors");
const ControllerAlumnos = require("./src/Controller/Alumnos.Controller");
const App = express();
const PORT = process.env.PORT || 5000;
const AlumnosRouter = require("./src/Routers/Alumnos.Router");

App.listen(PORT, ()=>{
    console.log(`Servidor corriendo en: http://localhost:${PORT}`);
})
App.use(cors());
App.use(express.json());
App.use(AlumnosRouter);