import { useState } from "react";
import { Heart, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
export default function CourseRecommendations({ courses }) {
  const [wishlist, setWishlist] = useState([]);

  const toggleWishlist = (courseId) => {
    if (wishlist.includes(courseId)) {
      setWishlist(wishlist.filter((id) => id !== courseId));
    } else {
      setWishlist([...wishlist, courseId]);
    }
  };
  console.log(courses);

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <h1 className="text-4xl font-bold mb-8">What to learn next</h1>

      <section>
        <h2 className="text-2xl font-bold mb-6">
          Because you viewed{" "}
          <span className="text-purple-600">
            "The Essential Boxing Basics Certificate Course for Beginners"
          </span>
        </h2>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {courses.map((course, i) => (
              <CourseCard
                key={i}
                course={course}
                inWishlist={wishlist.includes(course._id)}
                onWishlistToggle={() => toggleWishlist(course._id)}
              />
            ))}
          </div>

          <button className="absolute right-0 top-1/2 -translate-y-1/2 bg-white rounded-full shadow-lg p-2 z-10">
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      </section>
    </div>
  );
}

function CourseCard({
  course,
  inWishlist,
  onWishlistToggle,
  featured = false,
}) {
  const renderStars = (rating) => {
    return (
      <div className="flex items-center">
        <div className="flex text-amber-400">
          {[1, 2, 3, 4, 5].map((star) => (
            <span key={star}>
              {star <= Math.floor(rating)
                ? "★"
                : star - 0.5 <= rating
                ? "★"
                : "☆"}
            </span>
          ))}
        </div>
        <span className="ml-1">{rating}</span>
        <span className="text-gray-500 ml-1">({course.reviews})</span>
      </div>
    );
  };
  return (
    <Link to={`/description/${course._id}`}>
      <Card
        className={`overflow-hidden h-full flex flex-col ${
          featured ? "col-span-1 lg:col-span-2 lg:row-span-1" : ""
        }`}
      >
        <div className="relative">
          <img
            src={`http://localhost:8080/images/${course.thumbnail.filename}`}
            alt={course.title}
            className="w-full h-40 object-cover"
          />
        </div>
        <CardContent className="flex-1 flex flex-col p-4">
          <h3 className="font-semibold text-lg line-clamp-2 mb-1">
            {course.title}
          </h3>
          <p className="text-sm text-gray-600 mb-1">
            Created by{" "}
            <span className="font-bold">{course.instructor.name}</span>
          </p>
          <div className="mb-1">{renderStars(5)}</div>
          <div className="flex items-center mb-2">
            <span className="font-bold">{course.price}$</span>
            <span className="text-gray-500 line-through ml-2 text-sm font-bold">
              {course.price}$
            </span>
          </div>
          <div className="mt-auto flex gap-2">
            {course.premium && (
              <Badge
                variant="outline"
                className="bg-purple-100 text-purple-800 border-purple-200"
              >
                Premium
              </Badge>
            )}
            {course.bestseller && (
              <Badge
                variant="outline"
                className="bg-teal-100 text-teal-800 border-teal-200"
              >
                Bestseller
              </Badge>
            )}
          </div>

          <div className="mt-4 flex gap-2">
            <Button className="flex-1 bg-purple-600 hover:bg-purple-700">
              Add to cart
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={onWishlistToggle}
              className={inWishlist ? "text-red-500" : ""}
            >
              <Heart
                className={`h-5 w-5 ${inWishlist ? "fill-current" : ""}`}
              />
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
