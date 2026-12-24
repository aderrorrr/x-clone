const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", require("./routes/auth"));
app.use("/api", require("./routes/app"));
app.listen(5000, () => console.log("API on http://localhost:5000"));