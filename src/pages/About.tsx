export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            About <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Me</span>
          </h1>
          <p className="mt-4 text-lg text-gray-700 max-w-3xl">
            Master’s in Embedded Systems Engineering | Ex SDE at Jio (JPL) | Frontend-focused Full Stack Developer with a passion for building
            scalable, delightful user experiences. 2.3 years of professional experience across
            enterprise products | AI/ML Enthusiast
          </p>
          <div className="mt-6 flex gap-4">
            <a
              href="https://github.com/adeshmore"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center px-5 py-2.5 rounded-lg border border-gray-300 text-gray-800 hover:border-blue-600 hover:text-blue-600 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/adesh-more-b728651ab/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center px-5 py-2.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Experience Timeline */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Experience</h2>
          <div className="space-y-6">
            {/* SDE at Jio */}
            <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Software Development Engineer</h3>
                  <p className="text-gray-600">Jio Platforms Limited (JPL) · Full-time · On-site · Navi Mumbai</p>
                </div>
                <div className="text-sm text-gray-500">Jul 2023 – Oct 2025 · 2.3 Years</div>
              </div>
              <div className="mt-4">
                <h4 className="font-semibold text-gray-800 mb-3">Key Achievements & Responsibilities:</h4>
                <ul className="list-disc pl-5 text-gray-700 space-y-2">
                  <li><strong>PeopleFirst Platform:</strong> Developed and maintained enterprise platform serving 200,000+ employees across V1 and V2.</li>
                  <li><strong>Travel Module Development:</strong> Built comprehensive travel booking system for flights, hotels, and trains with seamless user experience.</li>
                  <li><strong>UI/UX Excellence:</strong> Created scalable, reusable components using Angular 16, React.js, HTML5, and CSS with focus on accessibility and responsive design.</li>
                  <li><strong>Performance Optimization:</strong> Implemented performance improvements and accessibility enhancements across multiple modules.</li>
                  <li><strong>Cross-functional Collaboration:</strong> Worked closely with backend teams to optimize API integrations and application efficiency.</li>
                  <li><strong>Module Development:</strong> Contributed to User Profile, Payroll, Approvals, and other critical business modules.</li>
                  <li><strong>Agile Development:</strong> Followed Agile methodologies, participated in code reviews, and maintained high code quality standards.</li>
                </ul>
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800 font-medium">
                    <strong>Impact:</strong> Platform serves 400K+ enterprise users with improved performance and user experience.
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-gray-500">Skills: Angular · React · AngularJS · HTML5 · CSS · TypeScript · Performance · Accessibility · Agile</p>
            </div>

            {/* Data Science Intern */}
            <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Data Science Intern</h3>
                  <p className="text-gray-600">CypherMatrix Technologies Pvt Ltd · Internship · Remote</p>
                </div>
                <div className="text-sm text-gray-500">Apr 2023 – May 2023 · 2 mos</div>
              </div>
              <ul className="mt-4 list-disc pl-5 text-gray-700 space-y-2">
                <li>Built models for graduate admission prediction and customer segmentation.</li>
                <li>Applied clustering and classification techniques; Python and ML toolchain.</li>
              </ul>
              <p className="mt-3 text-sm text-gray-500">Skills: Python · Machine Learning · Data Analysis</p>
            </div>

            {/* Web App Intern */}
            <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Web Application Intern</h3>
                  <p className="text-gray-600">Deldsim Community India · Internship · Remote</p>
                </div>
                <div className="text-sm text-gray-500">Dec 2021 – Jan 2022 · 2 mos</div>
              </div>
              <ul className="mt-4 list-disc pl-5 text-gray-700 space-y-2">
                <li>Designed and implemented web apps; integrated frontends with databases.</li>
                <li>Analyzed requirements and delivered optimized solutions.</li>
              </ul>
              <p className="mt-3 text-sm text-gray-500">Skills: HTML5 · CSS3 · JavaScript · Web Development</p>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Education</h2>

           <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100 mb-6">
            <h3 className="text-xl font-semibold text-gray-900"> Fachhochschule Dortmund - University of Applied Sciences and Arts</h3>
            <p className="text-gray-700">Master of Engineering (M.Eng.) in Embedded Systems Engineering (Oct 2025 – Nov 2027)</p>
            {/* <p className="text-gray-600 mt-2">
              CGPA: 8.72/10 · GPA: 1.6/4 (German) · GPA: 3.4/4 (US)
            </p> */}
            {/* <p className="text-gray-600 mt-2">
              Activities: 
            </p> */}
          </div>
          
          <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900">Savitribai Phule Pune University</h3>
            <p className="text-gray-700">Bachelor of Engineering, Electronics and Telecommunication (Aug 2019 – July 2023)</p>
            <p className="text-gray-600 mt-2">
              CGPA: 8.72/10 · GPA: 1.6/4 (German) · GPA: 3.4/4 (US)
            </p>
            <p className="text-gray-600 mt-2">
              Activities: Project competitions, tech events, hackathons. Coursework across Electronics, CS, and Management disciplines.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
