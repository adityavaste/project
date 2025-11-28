"use client";
import React from "react";
import { motion } from "framer-motion";

const KubernetesPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100 px-6 py-14">

      {/* Title Section */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-5xl font-extrabold text-center text-indigo-700 drop-shadow-sm"
      >
        Kubernetes (K8s)
      </motion.h1>

      <p className="text-center text-gray-700 mt-2 max-w-2xl mx-auto text-lg">
        The most powerful container orchestration system for deploying, scaling, and managing containerized applications.
      </p>

      {/* Hero Image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="max-w-4xl mx-auto mt-10"
      >
       
      </motion.div>

      {/* Section: What is Kubernetes */}
      <div className="max-w-5xl mx-auto mt-16">
        <motion.h2
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-indigo-800"
        >
          🔵 What is Kubernetes?
        </motion.h2>

        <p className="text-gray-600 mt-3 leading-7 text-lg">
          Kubernetes (K8s) is an open-source system that automates deployment, scaling,
          and management of containerized applications. It abstracts away infrastructure
          and gives you a declarative way to run applications reliably across distributed systems.
        </p>
      </div>

      {/* 3 Feature Cards */}
      <div className="grid md:grid-cols-3 gap-8 mt-12 max-w-6xl mx-auto">

        {/* Card 1 */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white p-7 rounded-2xl shadow-lg border hover:shadow-xl transition-all"
        >
         
          <h3 className="text-xl font-semibold text-center text-blue-700 ">Container Orchestration</h3>
          <p className="text-gray-600 text-center mt-2">
            K8s manages containers efficiently — ensuring they run properly, restart on failure, and stay healthy.
          </p>
        </motion.div>

        {/* Card 2 */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white p-7 rounded-2xl shadow-lg border hover:shadow-xl transition-all"
        >
         
          <h3 className="text-xl font-semibold text-center text-indigo-700">Auto Scaling</h3>
          <p className="text-gray-600 text-center mt-2">
            Kubernetes automatically adjusts replicas (pods) based on CPU, memory, or custom metrics.
          </p>
        </motion.div>

        {/* Card 3 */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white p-7 rounded-2xl shadow-lg border hover:shadow-xl transition-all"
        >
          
          <h3 className="text-xl font-semibold text-center text-purple-700">Self Healing</h3>
          <p className="text-gray-600 text-center mt-2">
            Pods automatically restart, reschedule, and heal without downtime.
          </p>
        </motion.div>
      </div>

      {/* Architecture Section */}
      <div className="max-w-5xl mx-auto mt-20">
        <motion.h2
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-indigo-800"
        >
          🧬 Kubernetes Architecture
        </motion.h2>

        <p className="text-gray-600 mt-3 leading-7 text-lg">
          A Kubernetes cluster consists of a <strong>Control Plane</strong> (brain) and <strong>Worker Nodes</strong>.
          Each part has specialized components that work together to keep applications running.
        </p>

        <div className="mt-8">
          <img
            src="/kubernetes-cluster-architecture (1).svg"
            alt="Kubernetes Architecture"
            className="rounded-xl shadow-lg w-full"
          />
        </div>
      </div>

      {/* Advanced Concepts Section */}
      <div className="max-w-6xl mx-auto mt-20 grid md:grid-cols-2 gap-10">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white p-8 rounded-2xl shadow-xl border"
        >
          <h3 className="text-2xl font-bold text-indigo-700">📌 Kubernetes Key Components</h3>
          <ul className="mt-4 space-y-3 text-gray-700">
            <li>• Pods – smallest deployable units</li>
            <li>• Deployments – manage pod replicas</li>
            <li>• Services – expose pods inside/outside cluster</li>
            <li>• ConfigMaps – store non-sensitive configs</li>
            <li>• Secrets – store sensitive data (passwords, tokens)</li>
            <li>• Ingress – manage external HTTP/HTTPS access</li>
            <li>• Volumes – persistent storage</li>
          </ul>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white p-8 rounded-2xl shadow-xl border"
        >
          <h3 className="text-2xl font-bold text-indigo-700">🚀 Why Kubernetes?</h3>
          <p className="text-gray-700 mt-3 leading-7">
            Kubernetes is used by every major cloud provider (AWS, GCP, Azure).
            It gives developers:
          </p>
          <ul className="mt-4 space-y-3 text-gray-700">
            <li>• Zero downtime deployments</li>
            <li>• High availability</li>
            <li>• Efficient resource utilization</li>
            <li>• Infrastructure-as-code approach</li>
            <li>• Cloud-native microservices support</li>
          </ul>
        </motion.div>

      </div>
    </div>
  );
};

export default KubernetesPage;
