import axios from "axios";
import {
  Check,
  Clock,
  Globe,
  Heart,
  Monitor,
  Play,
  Trophy,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function Description() {
  const { id } = useParams();
  const [course, setCourse] = useState({});
  const oneCourse = async () => {
    const res = await axios.get(
      `http://localhost:8080/course/SingleCourse/${id}`,
      { withCredentials: true }
    );
    setCourse(res?.data.course);
    console.log(res?.data?.course);
  };
  useEffect(() => {
    oneCourse();
  }, []);
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Course Header */}
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-xl font-bold mb-2">{course?.title}</h1>
        <div className="flex items-center gap-2 mb-4">
          <span className="bg-teal-600 text-white text-xs px-2 py-1 rounded">
            Bestseller
          </span>
          <span className="text-yellow-400 font-bold">4.9</span>
          <div className="flex text-yellow-400">
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star}>★</span>
            ))}
          </div>
          <a href="#" className="text-white underline text-sm">
            (234 ratings)
          </a>
          <span className="text-sm">7,990 students</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* Course Title and Description */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-4">{course?.title}</h1>
              <p className="text-lg mb-4">{course?.description}</p>

              <div className="flex items-center gap-2 mb-2">
                <span className="bg-teal-600 text-white text-xs px-2 py-1 rounded">
                  Bestseller
                </span>
                <span className="text-yellow-400 font-bold">4.9</span>
                <div className="flex text-yellow-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star}>★</span>
                  ))}
                </div>
                <a href="#" className="text-white underline text-sm">
                  (234 ratings)
                </a>
                <span className="text-sm">7,990 students</span>
              </div>

              <div className="text-sm text-gray-300 mb-4">
                <p>
                  Created by{" "}
                  <a href="#" className="text-purple-400 hover:underline">
                    Matt Garcia
                  </a>
                </p>
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-gray-300">
                <div className="flex items-center gap-1">
                  <Clock size={16} />
                  <span>Last updated 4/2025</span>
                </div>
                <div className="flex items-center gap-1">
                  <Globe size={16} />
                  <span>English</span>
                </div>
                <div className="flex items-center gap-1">
                  <Globe size={16} />
                  <span>English [Auto]</span>
                </div>
              </div>
            </div>

            {/* What you'll learn */}
            <div className="bg-zinc-900 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-bold mb-4">What you'll learn</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex gap-3">
                  <Check
                    className="text-gray-400 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <p>
                    Essential boxing training for complete beginners to advanced
                    boxers.
                  </p>
                </div>
                <div className="flex gap-3">
                  <Check
                    className="text-gray-400 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <p>
                    The ultimate collection of boxing fitness and skills
                    training whatever your level.
                  </p>
                </div>
                <div className="flex gap-3">
                  <Check
                    className="text-gray-400 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <p>
                    Get in amazing shape and become a skilled boxer with no
                    equipment required.
                  </p>
                </div>
                <div className="flex gap-3">
                  <Check
                    className="text-gray-400 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <p>
                    Boxing fitness and skills training for everyone from a
                    world-class boxing coach.
                  </p>
                </div>
                <div className="flex gap-3">
                  <Check
                    className="text-gray-400 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <p>
                    Learn how to wrap your hands safely for your boxing
                    training.
                  </p>
                </div>
                <div className="flex gap-3">
                  <Check
                    className="text-gray-400 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <p>
                    Learn how to stand, move, defend and throw your punches.
                  </p>
                </div>
                <div className="flex gap-3">
                  <Check
                    className="text-gray-400 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <p>
                    Learn how to shadow box effectively to sharpen your skills
                    and improve your fitness.
                  </p>
                </div>
                <div className="flex gap-3">
                  <Check
                    className="text-gray-400 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <p>
                    Learn how to work a boxing bag for excellent fitness and
                    improved skill.
                  </p>
                </div>
                <div className="flex gap-3">
                  <Check
                    className="text-gray-400 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <p>Learn how to skip or jump rope as a boxer.</p>
                </div>
                <div className="flex gap-3">
                  <Check
                    className="text-gray-400 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <p>Workout with Virtual Sparring!</p>
                </div>
              </div>
              <button className="flex items-center text-purple-400 mt-4 font-medium">
                <span>Show more</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="ml-1 w-4 h-4"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </div>
          </div>
          {/* Course Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-zinc-900 rounded-lg overflow-hidden sticky top-4">
              {/* Video Preview */}
              <Link to={`/play/${course?._id}`}>
                <div className="relative">
                  <img
                    src={`http://localhost:8080/images/${course?.thumbnail?.filename}`}
                    alt="Boxing Course Preview"
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button className="w-16 h-16 bg-white bg-opacity-80 rounded-full flex items-center justify-center">
                      <Play size={30} className="text-black ml-1" />
                    </button>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 p-3">
                    <p className="text-white font-medium">
                      Preview this course
                    </p>
                  </div>
                </div>
              </Link>

              {/* Price and CTA */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-3xl font-bold">${course?.price}</span>
                  <span className="text-gray-400 line-through">$ 3,299</span>
                  <span className="text-gray-300">88% off</span>
                </div>

                <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded mb-3">
                  Add to cart
                </button>

                <div className="absolute right-8 top-[260px]">
                  <button className="w-10 h-10 border border-gray-400 rounded-md flex items-center justify-center">
                    <Heart size={20} />
                  </button>
                </div>

                <button className="w-full border border-purple-600 text-purple-600 font-bold py-3 px-4 rounded mb-4">
                  Buy now
                </button>

                <p className="text-center text-sm mb-6">
                  30-Day Money-Back Guarantee
                </p>

                <div className="mb-6">
                  <h3 className="font-bold mb-3">This course includes:</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-3">
                      <Play size={16} className="text-gray-400" />
                      <span>14.5 hours on-demand video</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Monitor size={16} className="text-gray-400" />
                      <span>Access on mobile and TV</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-gray-400"
                      >
                        <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" />
                        <path d="M18 2a4 4 0 0 1 0 8" />
                        <path d="M22 6h-4" />
                      </svg>
                      <span>Full lifetime access</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Trophy size={16} className="text-gray-400" />
                      <span>Certificate of completion</span>
                    </li>
                  </ul>
                </div>

                <div className="flex justify-between mb-4">
                  <button className="text-purple-400 hover:underline">
                    Share
                  </button>
                  <button className="text-purple-400 hover:underline">
                    Gift this course
                  </button>
                  <button className="text-purple-400 hover:underline">
                    Apply Coupon
                  </button>
                </div>

                <div className="border-t border-gray-700 pt-4">
                  <div className="mb-2">
                    <span className="font-bold">CP130525</span>{" "}
                    <span className="text-sm">is applied</span>
                  </div>
                  <p className="text-sm text-gray-400 mb-3">Udemy coupon</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter Coupon"
                      className="flex-1 bg-black border border-gray-600 rounded p-2 text-white"
                    />
                    <button className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded">
                      Apply
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
