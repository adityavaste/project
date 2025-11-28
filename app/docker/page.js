"use client";
import React from "react";
import { motion } from "framer-motion";


const DockerPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-20 px-6">
      
      {/* ------------------ Hero Section ------------------ */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto text-center"
      >
        <div className="w-28 h-28 mx-auto bg-blue-200 rounded-full flex items-center justify-center shadow-md">
          <img src="/dockericon.jpg" className="w-16 h-16 object-contain" />
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-700 mt-6">
          Learn Docker – Build, Ship & Run Applications
        </h1>

        <p className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto">
          Docker helps you package your application with all dependencies into a 
          <span className="font-semibold"> portable container</span>.  
          Build once, run anywhere — on any cloud, VM, or physical machine.
        </p>
      </motion.div>

      {/* ------------------ Main Docker Illustration ------------------ */}
      <motion.div
        initial={{ scale: 0.9 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto mt-10"
      >
        <img
          src="/docker1.png"
          alt="Docker Illustration"
          className="rounded-xl shadow-lg w-full object-cover"
        />
      </motion.div>

      {/* ------------------ Concepts Section ------------------ */}
      <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-6xl mx-auto">

        {/* Dockerfile */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition"
        >
        
          <h2 className="text-xl font-semibold text-blue-700">What is Dockerfile?</h2>
          <p className="text-gray-600 mt-2 text-sm">
            A Dockerfile is a text document containing instructions to build a Docker Image.
            It defines environment setup, dependencies, source code & commands to run the app.
          </p>
          <ul className="mt-4 text-sm text-gray-700 list-disc pl-5">
            <li>Defines environment</li>
            <li>Installs dependencies</li>
            <li>Copies source code</li>
            <li>Runs commands</li>
          </ul>
        </motion.div>

        {/* Docker Image */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition"
        >
          <h2 className="text-xl font-semibold text-green-700">What is Docker Image?</h2>
          <p className="text-gray-600 mt-2 text-sm">
            A Docker Image is a read-only template built from a Dockerfile.  
            It contains everything your app needs to run.
          </p>
          <ul className="mt-4 text-sm text-gray-700 list-disc pl-5">
            <li>Lightweight template</li>
            <li>Immutable (never changes)</li>
            <li>Reusable across environments</li>
            <li>Push to Docker Hub or ECR</li>
          </ul>
        </motion.div>

        {/* Docker Container */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition"
        >
          
          <h2 className="text-xl font-semibold text-purple-700">What is Docker Container?</h2>
          <p className="text-gray-600 mt-2 text-sm">
            A Container is a running instance of an Image.  
            It is isolated, lightweight & extremely fast.
          </p>
          <ul className="mt-4 text-sm text-gray-700 list-disc pl-5">
            <li>Runs on any machine</li>
            <li>Isolated environment</li>
            <li>Uses OS-level virtualization</li>
            <li>Consumes minimal resources</li>
          </ul>
        </motion.div>

      </div>

      {/* ------------------ Extra Section: Docker Architecture ------------------ */}
      <div className="max-w-5xl mx-auto mt-20 bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-blue-700">
          Docker Architecture Overview
        </h2>

        <p className="text-gray-700 mt-4 text-center">
          Docker follows a **client–server architecture** consisting of:
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-10">

          <div className="bg-blue-50 rounded-xl p-6 shadow">
            <h3 className="text-xl font-bold text-blue-600">Docker Client</h3>
            <p className="text-gray-600 mt-2 text-sm">
              Responsible for sending commands like  
              <span className="font-mono"> docker build, docker run, docker pull </span>.
            </p>
          </div>

          <div className="bg-green-50 rounded-xl p-6 shadow">
            <h3 className="text-xl font-bold text-green-600">Docker Daemon</h3>
            <p className="text-gray-600 mt-2 text-sm">
              Runs in background, handles images, containers & builds.
            </p>
          </div>

          <div className="bg-yellow-50 rounded-xl p-6 shadow">
            <h3 className="text-xl font-bold text-yellow-600">Docker Registry</h3>
            <p className="text-gray-600 mt-2 text-sm">
              Stores images (Docker Hub, ECR, GCR, JFrog, Nexus).
            </p>
          </div>

        </div>
      </div>

      {/* ------------------ Bonus Section: Commands ------------------ */}
      <div className="max-w-4xl mx-auto mt-16">
        <h2 className="text-3xl font-bold text-blue-700 text-center">
          Most Used Docker Commands
        </h2>

        <div className="bg-black text-white p-6 rounded-xl font-mono text-sm mt-6 space-y-3">
          <p>docker build -t myapp .</p>
          <p>docker images</p>
          <p>docker run -p 3000:3000 myapp</p>
          <p>docker ps</p>
          <p>docker stop container-id</p>
          <p>docker pull nginx</p>
        </div>
      </div>

    </div>
  );
};

export default DockerPage;
