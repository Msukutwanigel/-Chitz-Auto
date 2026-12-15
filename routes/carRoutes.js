const express = require('express');
const router = express.Router();
const Car = require('../models/Car');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', async (req, res) => {
  try {
    const cars = await Car.find().sort({ createdAt: -1 });
    res.json(cars);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { make, model, price, description, imageUrl, isAvailable, isForSale } = req.body;
    if (!make || !model || price == null) {
      return res.status(400).json({ message: 'make, model, price are required' });
    }
    const car = await Car.create({
      make,
      model,
      price: Number(price),
      description: description || '',
      imageUrl: imageUrl || undefined,
      isAvailable: isAvailable ?? true,
      isForSale: isForSale ?? false,
    });
    res.status(201).json(car);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await Car.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;