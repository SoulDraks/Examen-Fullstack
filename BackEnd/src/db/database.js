const sqlite3 = require("sqlite3")
const path = require("path")
const RutaBD = path.join(__dirname, "./Alumnos.db")

const BDConexion = new sqlite3.Database(RutaBD, (error) => {
    if (error)
        console.log("Error al crear la base de datos. ❌");
    else
        console.log("Base de datos creada exitosamente ✔");
})

/* Creamos la tablita :D */
BDConexion.run(`
    CREATE TABLE IF NOT EXISTS Alumnos(
	    id	INTEGER PRIMARY KEY,
	    Nombre	TEXT,
	    Edad	INTEGER,
	    Dni	TEXT,
	    Nacionalidad TEXT,
	    Provincia	TEXT,
	    Localidad	TEXT,
	    CP	INTEGER
    );
`);

module.exports = BDConexion;