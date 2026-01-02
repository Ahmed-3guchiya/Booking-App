const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const slotRoutes = require("./routes/slots");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use("/api", slotRoutes);

app.listen(5000, () => console.log("Backend running on port 5000"));
