// "use client";

// import Link from "next/link";
// import { useState } from "react";


// export default function RegisterForm() {
//     const [name, setName] = useState("");
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [error, setError] = useState("");

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         if (!name || !email || !password) {
//             setError("all fields are neccessary");
//             return;
//         }
//         try {
//               const resUserExists = await fetch("api/userExists", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ email }),
//       });

//       const { user } = await resUserExists.json();

//       if (user) {
//         setError("User already exists.");
//         return;
//       }
//             const res = await fetch('api/register',
//                 {
//                     method: "POST",
//                     headers: {
//                         "Content-Type": "application/json"
//                     },
//                     body: JSON.stringify({
//                         name, email, password

//                     })
//                 })
//             if (res.ok) {
//                 const form = e.target
//                 form.reset()
//             }
//             else {
//                 console.log("user failed")
//             }


//         } catch (error) {
//             console.log("erroer")
//         }
//     };

//     return (
//         <div className="grid place-items-center h-screen">
//             <div className="shadow-lg p-5 rounded-lg border-t-4 border-green-400">
//                 <h1 className="text-xl font-bold my-4">Register</h1>

//                 <form onSubmit={handleSubmit} className="flex flex-col gap-3">
//                     <input
//                         onChange={(e) => setName(e.target.value)}
//                         type="text"
//                         placeholder="Full Name"
//                     />
//                     <input
//                         onChange={(e) => setEmail(e.target.value)}
//                         type="text"
//                         placeholder="Email"
//                     />
//                     <input
//                         onChange={(e) => setPassword(e.target.value)}
//                         type="password"
//                         placeholder="Password"
//                     />
//                     <button className="bg-green-600 text-white font-bold cursor-pointer px-6 py-2">
//                         Register
//                     </button>

//                     {error && (
//                         <div className="bg-red-500 text-white w-fit text-sm py-1 px-3 rounded-md mt-2">
//                             {error}
//                         </div>
//                     )}

//                     <Link className="text-sm mt-3 text-right" href={"/"}>
//                         Already have an account? <span className="underline">Login</span>
//                     </Link>
//                 </form>
//             </div>
//         </div>
//     );
// }


"use client";

import Link from "next/link";
import { useState } from "react";

export default function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      setError("All fields are required");
      return;
    }

    try {
      const resUserExists = await fetch("api/userExists", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const { user } = await resUserExists.json();

      if (user) {
        setError("User already exists.");
        return;
      }

      const res = await fetch("api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      if (res.ok) {
        e.target.reset();
      } else {
        console.log("Registration failed");
      }
    } catch (error) {
      console.log("Error occurred");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-200 via-white to-green-100 px-4">
      <div className="w-full max-w-sm backdrop-blur-xl bg-white/30 p-8 rounded-3xl shadow-xl border border-white/20">

        {/* Title */}
        <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
          Create Account ✨
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          {/* Full Name */}
          <input
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="Full Name"
            className="px-4 py-3 rounded-xl bg-white/70 border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-300 outline-none transition w-20"
          />

          {/* Email */}
          <input
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Email"
            className="px-4 py-3 rounded-xl bg-white/70 border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-300 outline-none transition"
          />

          {/* Password */}
          <input
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            className="px-4 py-3 rounded-xl bg-white/70 border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-300 outline-none transition "
          />

          {/* Register Button */}
          <button className="bg-green-600 hover:bg-green-700 transition text-white font-semibold py-3 rounded-xl shadow-md mt-2">
            Register
          </button>

          {/* Error Message */}
          {error && (
            <div className="bg-red-500/90 text-white text-sm py-2 px-4 rounded-xl text-center shadow-md">
              {error}
            </div>
          )}

          {/* Login Link */}
          <p className="text-sm text-center mt-4 text-gray-700">
            Already have an account?{" "}
            <Link href="/" className="font-semibold text-green-700 hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
