const Model = require("../Models/Alumnos.Model")

const ControllerAlumnos = {
    Alumnos: (req, res)=>{
        Model.ObtenerAlumnos((error, Datos)=>{
            if(error)
            {
                console.log("Datos no encontrados debido a: " + error);
                res.status(500).send.json({Error: "No se encontraron los datos."});
            }
            else
                res.json(Datos);
        })
    }
}

module.exports = ControllerAlumnos;