const Medicine = require("../models/Medicine");

exports.createMedicine = async (req, res, next) => {
  try {
    const med = new Medicine(req.body);
    const saved = await med.save();
    res.status(201).json(saved);
  } catch (err) {
    next(err);
  }
};

exports.getMedicines = async (req, res, next) => {
  try {
    const meds = await Medicine.find().sort({ createdAt: -1 });
    res.json(meds);
  } catch (err) {
    next(err);
  }
};

exports.updateMedicine = async (req, res, next) => {
  try {
    const updated = await Medicine.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

exports.deleteMedicine = async (req, res, next) => {
  try {
    const deleted = await Medicine.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Not found" });
    res.json({ message: "Medicine deleted" });
  } catch (err) {
    next(err);
  }
};
