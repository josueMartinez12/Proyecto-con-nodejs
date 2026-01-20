const mongoose = require('mongoose');

// Fíjate que aquí SOLO va la dirección, sin llaves { } ni opciones extra
mongoose.connect('mongodb://localhost:27017/')
  .then(() => console.log('Conexión exitosa a MongoDB'))
  .catch(err => console.error('Error de conexión a MongoDB:', err));