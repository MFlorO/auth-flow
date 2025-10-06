const express = require("express");
const helmet = require("helmet");
const morgan = require("morgan");
const cors = require("./config/cors");
const cookieParser = require('cookie-parser');
const routes = require("./router");
const { errorHandler } = require('./middleware/errorHandler');
const { apiLimiter } = require('./middleware/rateLimit');
const { isProd } = require("./config/env");

const app = express();

//! Cada app.use(...) agrega una capa de middleware que procesa la request antes de que llegue a tus rutas 

// Seguridad + CORS:
app.use(helmet());
app.use(cors);

// Logs
app.use(morgan(isProd ? "combined" : "dev"));

// Parsers
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Rutas
app.use('/', apiLimiter, routes);

// 404
app.use((req:any, res:any, _next:any) => res.status(404).json({ error: { message: "Not Found" } }));

// Manejo centralizado de errores
app.use(errorHandler);

module.exports = app;
