const db = require("../db/database")

const AlumnosTabla = {
    ObtenerAlumnos: (callback)=>{
        const query = "SELECT * FROM Alumnos";
        db.all(query, [], (error, datos)=>{
            if(error)
                console.log("No hay tabla.");
            else
            callback(null, datos);
        });
    }
}

module.exports = AlumnosTabla