const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
    filename: String,
    path: String,
    size: Number,
    mimetype: String,
    title: String

}, {
    timestamps: true
});
const thumbnail = new mongoose.Schema({
    filename: String,
    path: String,
    size: Number,
    mimetype: String,
})
const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    instructor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    level: {
        type: String,
        default: 'easy'
    },
    price: {
        type: String,
    },
    duration: {
        type: String
    },
    videos: [videoSchema],
    thumbnail: thumbnail,
}, {
    timestamps: true
});
const Course = mongoose.model('Course', courseSchema);
module.exports = Course 
