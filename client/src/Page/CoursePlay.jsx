import { useState } from "react";
import { Clock, Globe, Search, X } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { CourseUtils } from "../utils/Course.utils";
import { useEffect } from "react";
import VideoPlayer from "../Component/VideoPlayer";
import { useParams } from "react-router-dom";

export default function CoursePlay() {
  const [dismissSchedule, setDismissSchedule] = useState(false);
  const { id } = useParams();
  const [currVideo, setCurrentVideo] = useState(0);
  const [courseData, setCourseData] = useState({});
  const course = async () => {
    const res = await CourseUtils.getSingleCourse(id);
    setCourseData(res.course);
  };
  useEffect(() => {
    course();
  }, []);
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <div className="flex flex-col lg:flex-row min-h-screen">
        <div className="flex-1 flex flex-col">
          {/* Video player */}
          <div className="relative bg-black aspect-video flex items-center justify-center">
            {courseData?.videos?.length > 0 && (
              <VideoPlayer video={courseData.videos[currVideo]} />
            )}
          </div>

          <div className="border-b">
            <div className="container mx-auto px-4">
              <Tabs defaultValue="overview" className="w-full">
                <div className="flex items-center">
                  <Search className="w-5 h-5 text-gray-500 mr-2" />
                  <TabsList className="bg-transparent h-12">
                    <TabsTrigger
                      value="overview"
                      className="data-[state=active]:border-b-2 data-[state=active]:border-black data-[state=active]:shadow-none rounded-none px-4 font-medium"
                    >
                      Overview
                    </TabsTrigger>
                    <TabsTrigger
                      value="qa"
                      className="data-[state=active]:border-b-2 data-[state=active]:border-black data-[state=active]:shadow-none rounded-none px-4 font-medium"
                    >
                      Q&A
                    </TabsTrigger>
                  </TabsList>
                </div>

                <TabsContent value="overview" className="mt-6">
                  <div className="space-y-8">
                    <div>
                      <h1 className="text-2xl font-bold text-gray-800 mb-4">
                        Master Node by building a real-world RESTful API and web
                        app (with authentication, Node.js security, payments &
                        more)
                      </h1>

                      <div className="flex flex-wrap gap-8 mb-4">
                        <div className="flex items-center">
                          <span className="text-amber-500 font-bold text-xl">
                            4.6
                          </span>
                          <div className="flex ml-1 text-amber-500">★★★★★</div>
                          <span className="text-sm text-gray-600 ml-1">
                            (27,557 ratings)
                          </span>
                        </div>

                        <div>
                          <span className="font-bold">165,141</span>
                          <span className="text-sm text-gray-600 ml-1">
                            Students
                          </span>
                        </div>

                        <div>
                          <span className="font-bold">42 hours</span>
                          <span className="text-sm text-gray-600 ml-1">
                            Total
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2 text-sm">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>Last updated November 2024</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <Globe className="w-4 h-4" />
                          <span>English</span>
                          <span className="text-gray-500 mx-1">|</span>
                          <span>English, Arabic [Auto]</span>
                          <button className="text-indigo-600 ml-2">
                            26 more
                          </button>
                        </div>
                      </div>
                    </div>

                    {!dismissSchedule && (
                      <div className="border rounded-lg p-6 space-y-4">
                        <div className="flex items-start gap-4">
                          <Clock className="w-6 h-6 mt-1" />
                          <div className="flex-1">
                            <h3 className="font-bold text-lg mb-2">
                              Schedule learning time
                            </h3>
                            <p className="text-gray-700">
                              Learning a little each day adds up. Research shows
                              that students who make learning a habit are more
                              likely to reach their goals. Set time aside to
                              learn and get reminders using your learning
                              scheduler.
                            </p>
                            <div className="flex gap-2 mt-4">
                              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                                Get started
                              </Button>
                              <Button
                                variant="outline"
                                onClick={() => setDismissSchedule(true)}
                              >
                                Dismiss
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="grid md:grid-cols-3 gap-8">
                      <div>
                        <h3 className="font-bold mb-2">By the numbers</h3>
                      </div>
                      <div>
                        <p className="mb-1">
                          <span className="font-medium">Skill level:</span> All
                          Levels
                        </p>
                        <p className="mb-1">
                          <span className="font-medium">Students:</span> 165141
                        </p>
                        <p className="mb-1">
                          <span className="font-medium">Languages:</span>{" "}
                          English
                        </p>
                        <p className="mb-1">
                          <span className="font-medium">Captions:</span> Yes
                        </p>
                      </div>
                      <div>
                        <p className="mb-1">
                          <span className="font-medium">Lectures:</span> 229
                        </p>
                        <p className="mb-1">
                          <span className="font-medium">Video:</span> 42 total
                          hours
                        </p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="qa">
                  <div className="py-8">
                    <p className="text-gray-500">Q&A content would go here</p>
                  </div>
                </TabsContent>

                <TabsContent value="notes">
                  <div className="py-8">
                    <p className="text-gray-500">Notes content would go here</p>
                  </div>
                </TabsContent>

                <TabsContent value="announcements">
                  <div className="py-8">
                    <p className="text-gray-500">
                      Announcements content would go here
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="reviews">
                  <div className="py-8">
                    <p className="text-gray-500">
                      Reviews content would go here
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="learning-tools">
                  <div className="py-8">
                    <p className="text-gray-500">
                      Learning tools content would go here
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-[350px] border-l bg-gray-50">
          <div className="p-4 border-b flex items-center justify-between">
            <h2 className="font-bold text-lg">Course content</h2>
            <div className="flex items-center gap-2">
              <button className="text-indigo-600 font-medium">
                <span className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-5 h-5 mr-1"
                  >
                    <path d="M10 2a.75.75 0 0 1 .75.75v.25h2.5V2.75a.75.75 0 0 1 1.5 0v.25H17a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h2.25V2.75A.75.75 0 0 1 10 2Z" />
                    <path
                      fillRule="evenodd"
                      d="M12.53 8.22a.75.75 0 0 1 0 1.06l-4.5 4.5a.75.75 0 0 1-1.06-1.06l4.5-4.5a.75.75 0 0 1 1.06 0Z"
                      clipRule="evenodd"
                    />
                    <path
                      fillRule="evenodd"
                      d="M8.03 9.22a.75.75 0 0 1 0 1.06l-1.5 1.5a.75.75 0 0 1-1.06-1.06l1.5-1.5a.75.75 0 0 1 1.06 0Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  AI Assistant
                </span>
              </button>
              <button>
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="overflow-y-auto max-h-[calc(100vh-64px)]">
            <div className="p-4 space-y-4">
              {courseData.videos?.map((el, index) => (
                <CourseItem
                  key={index}
                  number={index + 1}
                  title={el?.title}
                  duration="20min"
                  onClick={console.log(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CourseItem({ number, title, duration }) {
  return (
    <div className="flex items-start gap-3 hover:bg-gray-100 p-2 rounded-md transition-colors">
      <Checkbox id={`lesson-${number}`} className="mt-1" />
      <div className="flex-1">
        <label htmlFor={`lesson-${number}`} className="cursor-pointer">
          <div className="font-medium">
            {number}. {title}
          </div>
          <div className="flex items-center text-sm text-gray-500 mt-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-4 h-4 mr-1"
            >
              <path
                fillRule="evenodd"
                d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm14.024-.983a1.125 1.125 0 0 1 0 1.966l-5.603 3.113A1.125 1.125 0 0 1 9 15.113V8.887c0-.857.921-1.4 1.671-.983l5.603 3.113Z"
                clipRule="evenodd"
              />
            </svg>
            {duration}
          </div>
        </label>
      </div>
    </div>
  );
}
