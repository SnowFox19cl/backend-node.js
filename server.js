const express = require('express');
const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static('.'));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

app.listen(port, () => {
    console.log(`Server corriendo en http://localhost:${port}`);
});

app.get('/contacto', (req, res) => {
    res.sendFile(__dirname + '/contacto.html');
});

app.post('/resultado', (req, res) => {
    const nombre = req.body.nombre;
    const mensaje = req.body.mensaje;
    console.log(`Nombre: ${nombre}, Mensaje: ${mensaje}`);
});