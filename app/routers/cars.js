const express = require('express');
const router = express.Router();
const carsController = require('../controllers/cars');

router.get('/cars', carsController.getCars);
router.get('/cars/:carId', carsController.getCar);
router.post('/cars', carsController.create);
router.put('/cars/:carId', carsController.update);
router.delete('/cars/:carId', carsController.delete);

module.exports = router;
