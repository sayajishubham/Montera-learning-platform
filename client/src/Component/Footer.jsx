export default function Footer() {
  return (
    <div className="min-h-screen bg-[#1c1d1f] text-white mt-[60px]">
      {/* Top companies banner */}
      <div className="border-b border-gray-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-lg mb-4 md:mb-0">
              <span className="font-bold">Top companies</span> choose{" "}
              <span className="text-purple-400 font-medium">
                Udemy Business
              </span>{" "}
              to build in-demand career skills.
            </p>
            <div className="flex flex-wrap items-center gap-8">
              <img
                src="/images/nasdaq-logo.png"
                alt="Nasdaq"
                className="h-8 object-contain"
              />
              <img
                src="/images/vw-logo.png"
                alt="Volkswagen"
                className="h-8 object-contain"
              />
              <img
                src="/images/netapp-logo.png"
                alt="NetApp"
                className="h-8 object-contain"
              />
              <img
                src="/images/eventbrite-logo.png"
                alt="Eventbrite"
                className="h-8 object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Skills and certifications section */}
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-10">
          Explore top skills and certifications
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: In-demand Careers */}
          <div>
            <h3 className="font-bold text-lg mb-4">In-demand Careers</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-purple-400">
                  Data Scientist
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Full Stack Web Developer
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Cloud Engineer
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Project Manager
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Game Developer
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 text-sm">
                  See all Career Accelerators
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Web Development */}
          <div>
            <h3 className="font-bold text-lg mb-4">Web Development</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-purple-400">
                  Web Development
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  JavaScript
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  React JS
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Angular
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Java
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: IT Certifications */}
          <div>
            <h3 className="font-bold text-lg mb-4">IT Certifications</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-purple-400">
                  Amazon AWS
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  AWS Certified Cloud Practitioner
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  AZ-900: Microsoft Azure Fundamentals
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  AWS Certified Solutions Architect - Associate
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Kubernetes
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Leadership */}
          <div>
            <h3 className="font-bold text-lg mb-4">Leadership</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-purple-400">
                  Leadership
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Management Skills
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Project Management
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Personal Productivity
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Emotional Intelligence
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5: Certifications by Skill */}
          <div>
            <h3 className="font-bold text-lg mb-4">Certifications by Skill</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-purple-400">
                  Cybersecurity Certification
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Project Management Certification
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Cloud Certification
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Data Analytics Certification
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  HR Management Certification
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 text-sm">
                  See all Certifications
                </a>
              </li>
            </ul>
          </div>

          {/* Column 6: Data Science */}
          <div>
            <h3 className="font-bold text-lg mb-4">Data Science</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-purple-400">
                  Data Science
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Python
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Machine Learning
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  ChatGPT
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Deep Learning
                </a>
              </li>
            </ul>
          </div>

          {/* Column 7: Communication */}
          <div>
            <h3 className="font-bold text-lg mb-4">Communication</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-purple-400">
                  Communication Skills
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Presentation Skills
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Public Speaking
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Writing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  PowerPoint
                </a>
              </li>
            </ul>
          </div>

          {/* Column 8: Business Analytics & Intelligence */}
          <div>
            <h3 className="font-bold text-lg mb-4">
              Business Analytics & Intelligence
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-purple-400">
                  Microsoft Excel
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  SQL
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Microsoft Power BI
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Data Analysis
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400">
                  Business Analysis
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
