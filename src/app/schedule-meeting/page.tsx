"use client";

import { useState, FormEvent } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface FormData {
  name: string;
  phone: string;
  email: string;
  city: string;
  business: string;
  message: string;
}

export default function ScheduleMeetingPage() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    city: "",
    business: "",
    message: "",
  });

  const benefits = [
    "Free marketing strategy consultation",
    "Lead generation plan tailored to your project",
    "Meta & Google Ads growth strategy",
    "ROI-focused campaign insights",
  ];

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbz89jkVdICYXi6fOz885VWU__y8HJfM03IpTa5e58d5p0ULB_NWqvbzPeMFlmNh18eq8g/exec",
        {
          method: "POST",
          mode: "no-cors",
          body: JSON.stringify({
            name: formData.name,
            phone: formData.phone,
            email: formData.email,
          }),
        }
      );

      alert("Call request submitted successfully!");

      setFormData({
        name: "",
        phone: "",
        email: "",
        city: "",
        business: "",
        message: "",
      });
    } catch (error) {
      alert("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navbar />

      <main className="pt-24">
        {/* Hero Section */}
        <section className="pt-8 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Schedule a{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-emerald-500 bg-clip-text text-transparent">
                Strategy Call
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
              Get a personalized plan to generate high-quality leads and scale your real estate sales.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">

            {/* LEFT SIDE */}
            <div className="lg:sticky lg:top-24 self-start">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
                What You&apos;ll Get
              </h2>

              <div className="space-y-5">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                      ✓
                    </div>
                    <p className="text-gray-700 text-lg pt-2">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT SIDE FORM */}
            <div>
              <div className="bg-white rounded-2xl p-8 shadow-xl border">
                <h3 className="text-xl font-bold mb-4">
                  Book Your Free Strategy Call
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    className="w-full p-4 border rounded-lg"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />

                  <input
                    type="tel"
                    required
                    placeholder="Phone Number"
                    className="w-full p-4 border rounded-lg"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />

                  <input
                    type="email"
                    required
                    placeholder="Email"
                    className="w-full p-4 border rounded-lg"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />

                  <button
                    type="submit"
                    className="w-full bg-emerald-600 text-white p-4 rounded-lg"
                  >
                    Schedule My Free Call
                  </button>
                </form>

                <p className="text-center mt-4 text-sm text-gray-500">
                  Or call:{" "}
                  <span className="text-emerald-600 font-semibold">
                    +91 91379 14527
                  </span>
                </p>
              </div>
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
