console.log('🔥 CARGANDO app.js DE LIBROS-API 🔥');
const swaggerUI = require('swagger-ui-express');
const swaggerSpec = require('./swagger');
const testRoutes = require('./routes/test.routes');


const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const bookRoutes = require('./routes/book.routes');
const authRoutes = require('./routes/auth.routes');

const app = express();


app.use(cors());
app.use(express.json());
app.use(morgan('dev'));


app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerSpec));
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api', testRoutes);

app.get('/', (req, res) => {
  res.send('API Libros funcionando 🚀');
});


module.exports = app;
