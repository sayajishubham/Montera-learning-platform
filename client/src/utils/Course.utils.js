import axios from "axios"

export const CourseUtils = {
    createCourse: async (data) => {
        try {
            const formData = new FormData();

            formData.append("title", data.title);
            formData.append("description", data.description);
            formData.append("instructor", data.instructor);
            formData.append("level", data.level);
            formData.append("price", data.price);
            formData.append("duration", data.duration);

            formData.append("CourseImage", data.CourseImage);

            data.videos.forEach((video) => {
                formData.append("videos", video.file);
                formData.append("videoTitles", video.title)
            });
            const res = await axios.post("http://localhost:8080/course/addcourse", formData, {
                withCredentials: true,
                headers: { "Content-Type": "multipart/form-data" }
            })

            return res
        } catch (error) {
            console.log(error.response?.data?.message)
        }
    },
    getCourse: async () => {
        try {
            const res = await axios.get("http://localhost:8080/course", {
                withCredentials: true
            })

            return res
        } catch (error) {
            console.log(error.response?.data?.message || "something error")

        }
    },
    getSingleCourse: async (id) => {
        try {
            const res = await axios.get(`http://localhost:8080/course/SingleCourse/${id}`, {
                withCredentials: true
            })
            console.log(res)
            return res.data
        } catch (error) {
            console.log(error.response?.data?.message || "something error")

        }
    }

}