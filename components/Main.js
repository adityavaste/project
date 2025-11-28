import React from "react";
import Link from "next/link";

const Main = () => {
  return (
    <>
      {/* ⭐ HERO SECTION */}
      <section className="bg-gradient-to-br from-blue-100 via-white to-blue-50 min-h-[50vh] sm:min-h-[60vh] md:min-h-[70vh] lg:min-h-[80vh] flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-12 lg:px-24">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-transparent bg-clip-text mb-4 sm:mb-5 md:mb-6 animate-pulse">
          Deploy Smarter. Learn Faster.
        </h1>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-gray-700 max-w-2xl">
          Master industry-leading tools like <span className="font-semibold text-black">Docker</span>,{" "}
          <span className="font-semibold text-black">Kubernetes</span>, and{" "}
          <span className="font-semibold text-black">Terraform</span> with beautifully crafted guides.
        </p>
      </section>

      {/* 📘 ABOUT DEVOPS SECTION */}
      <section className="w-11/12 sm:w-10/12 md:w-4/5 lg:w-3/4 mx-auto mt-10 sm:mt-12 md:mt-16 lg:mt-20 text-center">
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900">Why Learn DevOps?</h2>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 mt-3 sm:mt-4 md:mt-5 leading-relaxed max-w-3xl mx-auto">
          DevOps is the backbone of modern software engineering. It bridges the gap between development and operations
          by emphasizing automation, continuous integration, continuous delivery, and reliable infrastructure.
          Learning DevOps gives you the skills to build scalable, automated, and resilient systems used by top companies
          worldwide.
        </p>
      </section>

      {/* 🌟 KEY FEATURES SECTION */}
      <section className="w-11/12 sm:w-10/12 md:w-4/5 lg:w-3/4 mx-auto mt-10 sm:mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 lg:gap-10 text-center">
        {[
          { title: "Hands‑On Labs", desc: "Work on real projects with Docker, Kubernetes, Terraform & CI/CD pipelines." },
          { title: "Beginner‑Friendly", desc: "Concepts are explained step‑by‑step, making it easy to understand DevOps from scratch." },
          { title: "Job‑Ready Content", desc: "The content aligns with real-world DevOps engineer interview questions and workflows." },
        ].map((feature, i) => (
          <div key={i} className="bg-white/60 backdrop-blur-2xl p-4 sm:p-6 md:p-8 lg:p-10 rounded-3xl shadow-lg border border-white/20 hover:scale-105 transition">
            <h3 className="text-lg sm:text-xl md:text-2xl lg:text-2xl font-bold text-black mb-2 sm:mb-3">{feature.title}</h3>
            <p className="text-gray-700 text-sm sm:text-base md:text-base lg:text-base">{feature.desc}</p>
          </div>
        ))}
      </section>

      {/* 🌐 TOOLS GRID SECTION */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 lg:gap-10 w-11/12 sm:w-10/12 md:w-4/5 lg:w-3/4 mx-auto mt-10 sm:mt-12 md:mt-16 mb-10 sm:mb-12 md:mb-16">
        {[
          { name: "Docker", icon: "🐳", color: "hover:shadow-blue-400/40", desc: "Learn containerization, images, Dockerfiles, registries & more.", link: "/docker" },
          { name: "Kubernetes", icon: "☸️", color: "hover:shadow-yellow-300/40", desc: "Master pods, deployments, services, clusters & cloud-native scaling.", link: "/Kubernetes" },
          { name: "Terraform", icon: "⚙️", color: "hover:shadow-gray-500/40", desc: "Automate infrastructure with IaC, modules, state management & cloud provisioning.", link: "/Terraform" },
        ].map((tool, i) => (
          <Link key={i} href={tool.link}>
            <div className={`cursor-pointer group bg-white/40 backdrop-blur-xl shadow-xl rounded-3xl p-4 sm:p-6 md:p-8 lg:p-10 text-center border border-white/30 hover:-translate-y-1 sm:hover:-translate-y-2 md:hover:-translate-y-3 transition-all duration-300 ${tool.color}`}>
              <div className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 transition">{tool.icon}</div>
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-black">{tool.name}</h2>
              <p className="text-gray-700 text-sm sm:text-base md:text-base lg:text-base mt-2 sm:mt-3">{tool.desc}</p>
            </div>
          </Link>
        ))}
      </section>

      {/* ⭐ CALL TO ACTION */}
      <section className="bg-gradient-to-br from-purple-600 to-blue-600 py-10 sm:py-12 md:py-14 lg:py-16 text-center text-white mt-10">
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 sm:mb-3 md:mb-4">Start Your DevOps Journey Today</h2>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl max-w-2xl mx-auto mb-4 sm:mb-5 md:mb-6">
          Whether you're a beginner or preparing for interviews, our platform will guide you step‑by‑step.
        </p>
        <Link href="/contact">
          <button className="px-4 sm:px-6 md:px-8 lg:px-10 py-2 sm:py-3 md:py-4 bg-white text-purple-700 font-bold rounded-full shadow-xl hover:scale-105 transition">
            Get Started
          </button>
        </Link>
      </section>

      {/* 📊 STATS SECTION */}
      <section className="w-11/12 sm:w-10/12 md:w-4/5 lg:w-3/4 mx-auto mt-10 sm:mt-12 md:mt-16 mb-10 sm:mb-12 md:mb-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 lg:gap-10 text-center">
        {[
          { value: "50K+", label: "Students Learning DevOps", color: "text-purple-700" },
          { value: "120+", label: "Hands‑On Labs & Projects", color: "text-blue-700" },
          { value: "95%", label: "Interview Success Rate", color: "text-pink-700" },
        ].map((stat, i) => (
          <div key={i} className="bg-white/70 backdrop-blur-xl p-4 sm:p-6 md:p-8 lg:p-10 rounded-3xl shadow-lg border border-white/20 hover:scale-105 transition">
            <h3 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold ${stat.color} mb-2 sm:mb-3`}>{stat.value}</h3>
            <p className="text-gray-700 text-sm sm:text-base md:text-base lg:text-base">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* 🎓 COURSES / MODULES SECTION */}
      <section className="w-11/12 sm:w-10/12 md:w-4/5 lg:w-3/4 mx-auto mt-10 sm:mt-12 md:mt-16 text-center">
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900">Explore Our Learning Paths</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 lg:gap-10 mt-6 sm:mt-8 md:mt-10">
          {[
            { title: "Beginner Track", desc: "Linux basics, Git foundations, CI/CD intro & Docker essentials." },
            { title: "Intermediate Track", desc: "Kubernetes, Terraform basics, Cloud fundamentals & monitoring." },
            { title: "Advanced Track", desc: "Scalable deployments, Helm, advanced IaC, security & DevOps architecture." },
          ].map((course, i) => (
            <div key={i} className="bg-white/70 backdrop-blur-xl p-4 sm:p-6 md:p-8 lg:p-10 rounded-3xl shadow-lg hover:scale-105 transition border border-white/20">
              <h3 className="text-lg sm:text-xl md:text-2xl lg:text-2xl font-bold mb-2 sm:mb-3 text-black">{course.title}</h3>
              <p className="text-gray-700 text-sm sm:text-base md:text-base lg:text-base">{course.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="h-10 sm:h-16 md:h-20 lg:h-24"></div>


      {/* 🎬 VIDEO SECTION */}
      <section className="mt-10 sm:mt-12 md:mt-16 text-center w-full bg-black py-10 sm:py-12 md:py-14 lg:py-16">
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-4 sm:mb-5 md:mb-6">Watch: What is DevOps?</h2>
        <div className="w-11/12 md:w-3/5 mx-auto">
          <div className="aspect-video bg-gray-800 rounded-2xl shadow-xl flex items-center justify-center text-white text-xl sm:text-2xl md:text-3xl">
         <iframe
  className="w-full h-full"
  src="https://www.youtube.com/embed/Xrgk023l4lI?si=stw8kIiSnH7p_Il8"
  title="YouTube video player"
  frameBorder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowFullScreen
></iframe>


          </div>
        </div>
      </section>


      <div className="h-10 sm:h-16 md:h-20 lg:h-20"></div>


      {/* 🙋 FAQ SECTION */}
      <section className="w-11/12 sm:w-10/12 md:w-4/5 lg:w-3/4 mx-auto mt-10 sm:mt-12 md:mt-16 mb-10 sm:mb-12 md:mb-16">
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 text-center mb-4 sm:mb-6 md:mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4 sm:space-y-6 md:space-y-8 lg:space-y-10">
          {[
            { q: "What is DevOps?", a: "DevOps is a culture and set of practices that bring development and operations together to deliver faster and more reliable software." },
            { q: "Is coding required?", a: "Basic scripting helps, but DevOps focuses more on automation, tools, cloud and workflows—anyone can learn it." },
            { q: "How long does it take?", a: "With consistent practice, you can learn DevOps fundamentals within 2–3 months." },
          ].map((faq, i) => (
            <div key={i} className="bg-white/70 p-4 sm:p-6 md:p-8 lg:p-10 rounded-2xl shadow border border-white/20">
              <h3 className="font-bold text-sm sm:text-base md:text-lg lg:text-xl">{faq.q}</h3>
              <p className="mt-2 text-xs sm:text-sm md:text-base lg:text-base">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 📩 NEWSLETTER SECTION */}
      <section className="bg-gradient-to-r from-purple-600 to-blue-600 py-10 sm:py-12 md:py-14 lg:py-16 text-center text-white mt-10">
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-3 sm:mb-4 md:mb-5">Subscribe for Updates</h2>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl max-w-2xl mx-auto mb-4 sm:mb-5 md:mb-6">
          Get the latest guides, labs, project ideas & interview tips directly in your inbox.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 rounded-full text-black w-72 shadow-lg"
          />
          <button className="px-6 sm:px-10 md:px-12 py-2 sm:py-3 md:py-4 bg-white text-purple-700 font-bold rounded-full shadow-xl hover:scale-105 transition">
            Subscribe
          </button>
        </div>
      </section>

      <div className="h-10 sm:h-16 md:h-20 lg:h-24"></div>
    </>
  );
};

export default Main;
