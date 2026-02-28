const express = require("express");
const Auth = require("../middleware/auth");
const upload = require("../config/multer");
const CheckRole = require("../middleware/admin");
const uploadVideo = require('../config/VideoMulter');
const CourseController = require("../controllers/course.controller");




// Router
const courseRouter = express.Router();

// Routes
courseRouter.post("/addcourse", Auth, CheckRole, uploadVideo.fields([
    { name: "CourseImage", maxCount: 1 },
    { name: "videos", maxCount: 40 }
]), CourseController.AddCourse)
courseRouter.get('/', Auth, CourseController.getCourse)
courseRouter.get('/SingleCourse/:id', Auth, CourseController.getSingleCourse)
// export
module.exports = courseRouter;
