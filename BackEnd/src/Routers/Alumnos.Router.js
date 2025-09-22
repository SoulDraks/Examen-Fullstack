const Controller = require("../Controller/Alumnos.Controller");
const express = require("express")
const Router = express.Router();

Router.get("/Alumnos", Controller.Alumnos);

module.exports = Router