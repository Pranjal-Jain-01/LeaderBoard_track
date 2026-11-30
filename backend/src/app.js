const express = require('express')
const authRoutes = require('./routes/auth.routes')
const scoreRoutes = require('./routes/score.routes')




const app = express();
app.use(express.json());



app.use("/api/auth", authRoutes);
app.use("/api",scoreRoutes);


module.exports = app;