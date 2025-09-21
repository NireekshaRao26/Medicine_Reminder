const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/medicineController");

router.post("/", ctrl.createMedicine);
router.get("/", ctrl.getMedicines);
router.put("/:id", ctrl.updateMedicine);
router.delete("/:id", ctrl.deleteMedicine);

module.exports = router;
