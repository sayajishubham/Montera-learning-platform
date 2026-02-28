import { useState } from "react";
// import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CourseUtils } from "../utils/Course.utils";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
export default function AddCourse() {
  const { user } = useSelector((store) => store.auth);
  const navigate = useNavigate();
  const [currentVideoFile, setCurrentVideoFile] = useState(null);
  const [currentVideoTitle, setCurrentVideoTitle] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    instructor: user?._id,
    duration: "",
    level: "beginner",
    price: "",
    CourseImage: "",
    videos: [],
  });

  const handleImagesChange = (e) => {
    const selectedFile = e.target.files[0];
    setFormData({ ...formData, CourseImage: selectedFile });
  };

  const handleFilesChange = (e) => {
    const selectedFiles = Array.from(e.target.files);

    const VideoObj = selectedFiles.map((file) => ({
      file,
      title: "",
    }));
    setFormData((prev) => ({
      ...prev,
      videos: [...prev.videos, ...VideoObj],
    }));
  };

  // const handleTitleChange = (index, newTitle) => {
  //   const updatedVideos = [...formData.videos];
  //   updatedVideos[index].title = newTitle;

  //   setFormData((prev) => ({
  //     ...prev,
  //     videos: updatedVideos,
  //   }));
  // };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value, name) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await CourseUtils.createCourse(formData);
      console.log(FormData);
      if (res.status === 200) {
        setFormData({
          title: "",
          description: "",
          instructor: user?._id,
          duration: "",
          level: "beginner",
          price: "",
          CourseImage: "",
          videos: [],
        });

        navigate("/");
      }
      console.log(res);
    } catch (error) {
      console.log(error);
    }
    setIsSubmitting(true);
  };
  const addSingleVideo = () => {
    if (!currentVideoFile || !currentVideoTitle) return;

    const newVideo = { file: currentVideoFile, title: currentVideoTitle };
    setFormData((prev) => ({
      ...prev,
      videos: [...prev.videos, newVideo],
    }));
    console.log(FormData.videos);
    // Reset input fields
    setCurrentVideoFile(null);
    setCurrentVideoTitle("");
  };

  return (
    <div className="container mx-auto py-10">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Add New Course</CardTitle>
          <CardDescription>
            Fill in the details below to add a new course to the database.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Course Title</Label>
              <Input
                id="title"
                name="title"
                placeholder="Introduction to React"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="A comprehensive course covering React fundamentals..."
                value={formData.description}
                onChange={handleChange}
                required
                rows={4}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="videos">Course Cover Image</Label>
              <Input
                id="videos"
                name="videos"
                type="file"
                accept="image/*"
                onChange={handleImagesChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="videos">Course Videos</Label>
              <Input
                id="videos"
                name="videos"
                type="file"
                accept="video/*"
                multiple
                onChange={(e) => setCurrentVideoFile(e.target.files[0])}
                required
              />
              <label htmlFor="video-title">Title of video</label>
              <Input
                type="text"
                placeholder="Title"
                value={currentVideoTitle}
                onChange={(e) => setCurrentVideoTitle(e.target.value)}
              />
              <ul>
                {formData.videos.map((el, i) => {
                  return (
                    <li key={i} className="text-[14px] font-bold ">
                      <p className="flex justify-between bg-amber-300">
                        <span>{el.file.name}</span> <span>{el.title}</span>{" "}
                      </p>
                    </li>
                  );
                })}
              </ul>
              <Button type="button" onClick={addSingleVideo}>
                Add
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="instructor">Instructor</Label>
                <Input
                  id="instructor"
                  name="instructor"
                  placeholder="John Doe"
                  value={formData.instructor}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Duration (hours)</Label>
                <Input
                  id="duration"
                  name="duration"
                  type="number"
                  placeholder="10"
                  value={formData.duration}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="level">Difficulty Level</Label>
                <Select
                  value={formData.level}
                  onValueChange={(value) => handleSelectChange(value, "level")}
                >
                  <SelectTrigger id="level">
                    <SelectValue placeholder="Select level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="price">Price ($)</Label>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  step="0.01"
                  placeholder="49.99"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button
              variant="outline"
              type="button"
              // onClick={() => router.back()}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Adding..." : "Add Course"}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
