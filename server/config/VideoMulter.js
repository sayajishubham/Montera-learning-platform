const multer = require("multer");
const fs = require("fs");
const path = require("path");

const folderName = "./uploads";
const imageFolder = path.join(folderName, "images");
const videoFolderName = path.join(folderName, "videos");

[folderName, imageFolder, videoFolderName].forEach((folder) => {
    if (!fs.existsSync(folder)) {
        fs.mkdirSync(folder, { recursive: true });
    }
})

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        if (file.fieldname === "CourseImage") {
            if (!file.mimetype.startsWith("image/")) {
                return cb(new Error("Only image files are allowed for CourseImage"), null);
            }
            return cb(null, imageFolder);
        }
        if (!file.mimetype.startsWith("video/")) {
            return cb(new Error("Only video files are allowed"), null);
        }

        cb(null, videoFolderName);
    },
    filename: function (req, file, cb) {
        const uniqueName = `${Date.now()}-${file.originalname}`;
        cb(null, uniqueName);
    },
});

const uploadVideo = multer({ storage });

module.exports = uploadVideo;
