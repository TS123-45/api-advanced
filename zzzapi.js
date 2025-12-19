const express = require("express");
const router = express.Router();

const app = express();

const selectRoutes = require("./routes/selectRoutes");
const insertRoutes = require("./routes/insertRoutes");
const updateRoutes = require("./routes/updateRoutes");
const deleteRoutes = require("./routes/deleteRoutes");

router.use("/select", selectRoutes);
router.use("/insert", insertRoutes);
router.use("/update", updateRoutes);
router.use("/delete", deleteRoutes);

module.exports = router;
