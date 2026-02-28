const express = require("express");
const cors = require('cors')
const connection = require("./config/db");
const userRouter = require("./routes/user.routes");
const courseRouter = require("./routes/course.routes");
require("dotenv").config();
var cookieParser = require("cookie-parser");
const CartRouter = require("./routes/cart.routes");
const app = express();
app.set("view engine", "ejs");
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}))
app.use(express.static("./uploads"))


app.use("/api/user", userRouter);
app.use("/course", courseRouter);
app.use("/cart", CartRouter)

app.use((err, req, res, next) => {
  err.statusCode = err.statusCode || 500
  err.status = err.status || 'error'


  res.status(err.statusCode).json({
    status: err.status,
    message: err.message
  })
})

app.listen(process.env.PORT || 3000, async () => {
  try {
    await connection;
    console.log("server is running");
  } catch (error) {
    console.log(error);
  }
});
