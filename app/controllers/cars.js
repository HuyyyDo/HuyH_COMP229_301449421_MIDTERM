const Car = require('../models/cars');


module.exports.getCars = async function (req, res, next) {
  try {
    const cars = await Car.find().lean();
    res.status(200).json(cars);
  } catch (err) {
    next(err);
  }
};


module.exports.getCar = async function (req, res, next) {
  try {
    const car = await Car.findById(req.params.carId).lean();
    if (!car) return res.status(404).json({ message: 'Car not found' });
    res.json(car);
  } catch (err) {
    next(err);
  }
};


module.exports.create = async function (req, res, next) {
  try {
    const created = await Car.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    err.status = 400;
    next(err);
  }
};


module.exports.update = async function (req, res, next) {
  try {
    const updated = await Car.findByIdAndUpdate(req.params.carId, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ message: 'Car not found' });
    res.json(updated);
  } catch (err) {
    err.status = 400;
    next(err);
  }
};


module.exports.delete = async function (req, res, next) {
  try {
    const result = await Car.findByIdAndDelete(req.params.carId);
    if (!result) return res.status(404).json({ message: 'Car not found' });
    res.status(204).send();
  } catch (err) {
    err.status = 400;
    next(err);
  }
};
