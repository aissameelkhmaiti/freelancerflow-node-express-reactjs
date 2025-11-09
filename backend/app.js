const express = require("express");
const app = express();
app.use(express.json());
const cookieParser = require('cookie-parser');
require("./config/db");
require("dotenv").config();
const authRouter = require("./routes/authRouter")
const userRouter = require("./routes/userRouter")
const projectRouter = require("./routes/projectRouter")
const applicationRoutes = require("./routes/applicationRouter");




const cors = require("cors");
app.use(cors());

// Routers
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/project", projectRouter);
app.use("/api/applications", applicationRoutes);

app.listen(process.env.PORT || 2001, () => console.log(`Server running `));

module.exports = app;