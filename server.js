console.log("STARTING SERVER");

require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const serviceRoutes = require("./routes/service.routes");
const projectRoutes = require("./routes/project.routes");
const referenceRoutes = require("./routes/reference.routes");
const userRoutes = require("./routes/user.routes");

const app = express();

connectDB();

app.use(express.json());
app.use("/api/services", serviceRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/references", referenceRoutes);
app.use("/api/users", userRoutes);
app.get("/", (req, res) => {
  res.send("Portfolio Backend Running");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});