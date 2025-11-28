import React from "react";

const page = () => {
  return (
    <div className="pt-24 pb-20 px-6 md:px-16 lg:px-32">

      {/* HERO SECTION */}
      <div className="text-center mb-16">
        <div className="inline-block p-6 bg-purple-100 rounded-full shadow-md">
          <img src="/terraform.png" className="w-20 h-20 object-contain" />
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mt-6">
          Terraform – Build Your Cloud with Code
        </h1>

        <p className="text-gray-600 mt-4 text-lg max-w-3xl mx-auto">
          Terraform is an Infrastructure as Code (IaC) tool that allows you to
          automate and manage your cloud resources using declarative configuration files.
        </p>
      </div>


      {/* SECTIONS */}
      <div className="grid md:grid-cols-2 gap-10 lg:gap-16">

        {/* What is Terraform */}
        <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-200 hover:shadow-2xl transition">
          <h2 className="text-2xl font-bold text-purple-700 mb-4">
            What Exactly is Terraform?
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Terraform is a powerful automation tool from HashiCorp that lets you define your
            entire cloud infrastructure — servers, networks, databases, firewalls and more —
            all through simple configuration files.
            These files are version-controlled, reusable, predictable, and consistent across all environments.
          </p>
        </div>

        {/* Why Terraform */}
        <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-200 hover:shadow-2xl transition">
          <h2 className="text-2xl font-bold text-purple-700 mb-4">
            Why is Terraform so Popular?
          </h2>
          <ul className="text-gray-600 space-y-3">
            <li>✔ Supports 200+ cloud providers (AWS, Azure, GCP, VMware, DigitalOcean…)</li>
            <li>✔ Declarative IaC approach — write “what you want”, Terraform creates it</li>
            <li>✔ Designed for automation & DevOps pipelines</li>
            <li>✔ State management for tracking infrastructure</li>
            <li>✔ Reusable modules for large-scale deployments</li>
          </ul>
        </div>

      </div>

      {/* FEATURES */}
      <h2 className="text-3xl font-bold text-gray-800 mt-20 mb-8 text-center">
        Key Terraform Concepts
      </h2>

      <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-10">

        {/* Terraform Configuration */}
        <div className="bg-purple-50 p-8 rounded-2xl shadow-md hover:shadow-lg transition">

          <h3 className="text-xl font-semibold mb-3 text-purple-700">Configuration</h3>
          <p className="text-gray-600">
            Terraform configuration files (.tf) define the infrastructure — resources, variables,
            providers, outputs, and modules.
          </p>
        </div>

        {/* Terraform State */}
        <div className="bg-blue-50 p-8 rounded-2xl shadow-md hover:shadow-lg transition">

          <h3 className="text-xl font-semibold mb-3 text-blue-700">State File</h3>
          <p className="text-gray-600">
            The <b>terraform.tfstate</b> file tracks all live resources and acts as the
            source of truth for infrastructure.
          </p>
        </div>

        {/* Modules */}
        <div className="bg-green-50 p-8 rounded-2xl shadow-md hover:shadow-lg transition">

          <h3 className="text-xl font-semibold mb-3 text-green-700">Modules</h3>
          <p className="text-gray-600">
            Modules let you organize, reuse, and standardize infrastructure across environments.
          </p>
        </div>

      </div>

      {/* WORKFLOW SECTION */}
      <div className="mt-20 bg-gradient-to-r from-purple-600 to-purple-800 rounded-2xl p-10 text-white shadow-lg">
        <h2 className="text-3xl font-bold mb-6">Terraform Workflow</h2>
        <ul className="space-y-2 text-lg">
          <li>1️⃣ <b>Write</b> — Create your tf files</li>
          <li>2️⃣ <b>Init</b> — terraform init</li>
          <li>3️⃣ <b>Plan</b> — terraform plan</li>
          <li>4️⃣ <b>Apply</b> — terraform apply</li>
          <li>5️⃣ <b>Destroy</b> — terraform destroy</li>
        </ul>
      </div>
    </div>
  );
};

export default page;
