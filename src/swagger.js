const swaggerJSDoc = require('swagger-jsdoc');
const path = require('path');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Biblioteca',
      version: '1.0.0',
      description: 'Documentación de la API de libros'
    },
    servers: [
      {
        url: 'http://200.7.102.135:3000',
        description: 'Servidor local'
      }
    ]
  },
  // 🔥 ruta correcta absoluta
  apis: [path.join(__dirname, 'routes/*.js')]
};

const swaggerSpec = swaggerJSDoc(options);
module.exports = swaggerSpec;
