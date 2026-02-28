const Course = require('../models/course.model');
const userModel = require('../models/user.models')
const CourseController = {
    AddCourse: async (req, res) => {
        // const { videoTitles } = req.body.videos
        console.log(req.body)
        const { title, description, instructor, level, price, duration, videoTitles } = req.body;
        // console.log(videoTitles)
        const videoFiles = req.files?.videos || [];
        const thumbnailFile = req.files?.CourseImage?.[0];

        if (!title || !description || !instructor || !level || !price || !duration) {
            return res.status(400).json({
                message: "Please Fill all the Fields"
            });
        }
        if (!thumbnailFile) {
            return res.status(400).json({
                message: "Course thumbnail image is required"
            });
        }
        try {
            const videos = videoFiles.map((file, index) => ({
                filename: file.filename,
                path: file.path,
                size: file.size,
                mimetype: file.mimetype,
                title: Array.isArray ? videoTitles[index] : videoTitles
            }));
            const thumbnail = {
                filename: thumbnailFile.filename,
                path: thumbnailFile.path,
                size: thumbnailFile.size,
                mimetype: thumbnailFile.mimetype,
            };
            const newCourse = await Course.create({
                title,
                description,
                instructor,
                level,
                price,
                duration,
                videos,
                thumbnail
            });
            return res.status(200).json({
                message: "Course Created successFully",
                course: newCourse
            });
        } catch (error) {
            console.error("Error creating course:", error);
            return res.status(500).json({
                message: "Something went wrong while submitting the course",
                error: error.message
            });
        }
    },

    getCourse: async (req, res) => {
        try {
            const courses = await Course.find().populate("instructor", 'name');

            if (courses.length === 0) {
                return res.status(200).json({
                    message: "No Course"
                });
            }

            return res.status(200).json({
                message: "All Courses",
                courses
            });
        } catch (error) {
            console.error("Error fetching courses:", error);
            return res.status(400).json({
                message: "Something went wrong while fetching course",
                error: error.message
            });
        }
    },

    getSingleCourse: async (req, res) => {
        const id = (req.params.id)
        if (!id) {
            return res.status(400).json({
                message: "please send id"
            })
        }
        try {
            const data = await Course.findOne({ _id: id })
            if (data === null) {
                return res.status(200).json({
                    message: "inValid Id"
                })
            }
            return res.status(200).json({
                message: "Success",
                course: data
            })

        } catch (error) {
            return res.status(404).json({
                message: "No course found"
            })
        }
    }

};

module.exports = CourseController;