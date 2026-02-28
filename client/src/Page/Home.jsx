import React, { useEffect } from "react";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useSelector } from "react-redux";
import CourseRecommendations from "../Component/Course";
import { image } from "../utils/Ui.utils";
import { CourseUtils } from "../utils/Course.utils";
export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [courses, setCourses] = useState([]);
  const { user } = useSelector((store) => store.auth);
  console.log(user);
  const slides = [
    {
      title: "Skills that open doors for you",
      description:
        "It's our best sale of the season. Unlock new career opportunities with courses from ₹399. Sale ends May 22.",
      image: "/images/person-laptop.png",
    },
    {
      title: "Learn at your own pace",
      description:
        "Access courses anytime, anywhere. Study when it's convenient for you and master new skills on your schedule.",
      image: "/images/person-laptop.png",
    },
  ];
  useEffect(() => {
    async function courses() {
      const res = await CourseUtils.getCourse();
      if (res?.status === 200) {
        setCourses(res?.data?.courses);
      }
    }
    courses();
  }, []);
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="min-h-screen  ">
      <div className="container mx-auto px-4 py-8">
        {/* Profile Section */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 bg-[#222] rounded-full flex items-center justify-center text-xl font-bold">
            <img
              src={image(user) || "/images/default-avatar.png"}
              className="rounded-full w-16 h-16"
            />
          </div>
          <div>
            <h1 className="text-2xl font-bold">
              Welcome back, {user?.name || "user"}{" "}
            </h1>
            <a href="#" className="text-purple-500 underline">
              Add occupation and interests
            </a>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative mb-16 overflow-hidden rounded-lg">
          <div className="bg-purple-600 rounded-lg relative">
            <div className="flex items-center">
              <div className="w-full md:w-1/2 p-8 md:p-12">
                <div className="bg-white text-black p-6 md:p-8 rounded-lg">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    {slides[currentSlide].title}
                  </h2>
                  <p className="text-gray-700">
                    {slides[currentSlide].description}
                  </p>
                </div>
              </div>
              <div className="hidden md:block w-1/2 relative h-[400px]">
                <div className="absolute inset-0 bg-purple-600 overflow-hidden">
                  <div className="absolute right-0 top-0 bottom-0 w-full h-full">
                    {/* <img
                      src={"" || "/placeholder.svg"}
                      alt="Person with laptop"
                      className="object-cover h-full w-full"
                    /> */}
                    {/* Decorative elements */}
                    <div className="absolute inset-0 pointer-events-none">
                      <svg
                        viewBox="0 0 500 500"
                        className="absolute top-0 right-0 w-full h-full"
                      >
                        <path
                          d="M250,0 L500,0 L500,500 L0,500 Z"
                          fill="black"
                          opacity="0.3"
                        />
                      </svg>
                      <div className="absolute top-[20%] left-[10%] w-[80%] h-[80%] border-2 border-white rounded-full opacity-20"></div>
                      <div className="absolute top-[10%] left-[20%] w-[60%] h-[60%] border-2 border-white rounded-full opacity-20"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center text-black"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center text-black"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Learning Section */}
        <div className="mb-8">
          {/* <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold">Let's start learning</h2>
            <a href="#" className="text-purple-500">
              My learning
            </a>
          </div> */}
        </div>
      </div>
      <CourseRecommendations courses={courses} />
    </div>
  );
}
