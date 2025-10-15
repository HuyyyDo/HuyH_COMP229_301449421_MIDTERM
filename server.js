const express = require('express');
const createError = require('http-errors');
const morgan = require('morgan');
const cors = require('cors');
const compression = require('compression');
const methodOverride = require('method-override');
const bodyParser = require('body-parser');

const connectDB = require('./config/db');
const carRouter = require('./app/routers/cars');
const indexRouter = require('./app/routers/index');

const app = express();


app.use(morgan('dev'));
app.use(cors());
app.use(compression());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride());


connectDB();


app.use('/', indexRouter);
app.use('/api', carRouter);


app.use((req, res, next) => next(createError(404)));


app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({ message: err.message || 'Server Error', status });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
