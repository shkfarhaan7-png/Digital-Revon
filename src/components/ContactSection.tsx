"use client";

import { useState, FormEvent } from "react";
import { Phone, Mail, Clock } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

interface FormData {
  name: string;
  phone: string;
  email: string;
  city: string;
  business: string;
  message: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    city: "",
    business: "",
    message: "",
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbywVuFdKQ3s68IbkYhuJQVEdQBnL6qewDmK1x3FzSW0lgWhPlMiq2tJh95Hh-Mgv1Itwg/exec",
        {
          method: "POST",
          mode: "no-cors",
          body: JSON.stringify(formData),
        }
      );

      alert("Lead submitted successfully!");

      setFormData({
        name: "",
        phone: "",
        email: "",
        city: "",
        business: "",
        message: "",
      });
    } catch (error) {
      alert("Error submitting form");
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection>
          <div className="text-center mb-14">
            <div className="inline-flex items-center px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-full text-emerald-700 text-sm font-medium mb-6">
              Get In Touch
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Let&apos;s Start Your
              <br />
              <span className="text-gradient">Growth Journey</span>
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-base">
              Ready to generate quality leads for your real estate business?
              Contact us today for a free consultation.
            </p>
          </div>
        </AnimatedSection>

        {/* Main Layout - Single Column Centered */}
        <div className="max-w-2xl mx-auto">
          {/* Contact Info Cards */}
          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            <AnimatedSection delay={100}>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-emerald-100 group h-full min-h-[140px] flex flex-col justify-center">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl flex items-center justify-center mx-auto mb-4 transition-transform duration-300 group-hover:scale-110">
                  <Phone className="w-5 h-5 text-emerald-600" />
                </div>
                <p className="text-xs text-gray-400 mb-1 uppercase tracking-wide">Phone</p>
                <a
                  href="tel:+919137914527"
                  className="text-sm font-bold text-gray-900 hover:text-emerald-600 transition-colors"
                >
                  91379 14527
                </a>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={150}>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-emerald-100 group h-full min-h-[140px] flex flex-col justify-center">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl flex items-center justify-center mx-auto mb-4 transition-transform duration-300 group-hover:scale-110">
                  <Mail className="w-5 h-5 text-emerald-600" />
                </div>
                <p className="text-xs text-gray-400 mb-1 uppercase tracking-wide">Email</p>
                <a
                  href="mailto:hello@digitalrevon.com"
                  className="text-xs sm:text-sm font-bold text-gray-900 hover:text-emerald-600 transition-colors break-words"
                >
                  hello@digitalrevon.com
                </a>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-emerald-100 group h-full min-h-[140px] flex flex-col justify-center">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl flex items-center justify-center mx-auto mb-4 transition-transform duration-300 group-hover:scale-110">
                  <Clock className="w-5 h-5 text-emerald-600" />
                </div>
                <p className="text-xs text-gray-400 mb-1 uppercase tracking-wide">Hours</p>
                <p className="text-sm font-bold text-gray-900">
                  Mon - Sat: 9AM - 7PM
                </p>
              </div>
            </AnimatedSection>
          </div>

          {/* Form */}
          <AnimatedSection delay={250}>
            <div className="bg-white rounded-2xl p-8 sm:p-10 shadow-xl shadow-gray-200/50 border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Get High Quality Leads Now
              </h3>
              <p className="text-gray-500 text-sm mb-8">
                Fill out the form and our team will contact you within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white outline-none transition-all duration-200 placeholder:text-gray-400"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>

                <div>
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white outline-none transition-all duration-200 placeholder:text-gray-400"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />
                </div>

                <div>
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white outline-none transition-all duration-200 placeholder:text-gray-400"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>

                <div>
                  <select
                    required
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white outline-none transition-all duration-200 text-gray-700"
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                  >
                    <option value="" className="text-gray-400">Select City</option>
                    <option value="mumbai">Mumbai</option>
                    <option value="delhi">Delhi</option>
                    <option value="bangalore">Bangalore</option>
                    <option value="hyderabad">Hyderabad</option>
                    <option value="pune">Pune</option>
                    <option value="chennai">Chennai</option>
                    <option value="kolkata">Kolkata</option>
                    <option value="ahmedabad">Ahmedabad</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <input
                    type="text"
                    placeholder="Business / Company Name"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white outline-none transition-all duration-200 placeholder:text-gray-400"
                    value={formData.business}
                    onChange={(e) =>
                      setFormData({ ...formData, business: e.target.value })
                    }
                  />
                </div>

                <div>
                  <textarea
                    rows={4}
                    placeholder="Message"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white outline-none transition-all duration-200 resize-none placeholder:text-gray-400"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/30 hover:scale-[1.02] active:scale-[0.98]"
                >
                  Get High Quality Leads Now →
                </button>

                <p className="text-center text-gray-400 text-xs pt-2">
                  By submitting, you agree to our{" "}
                  <a
                    href="#"
                    className="text-emerald-600 hover:text-emerald-700 font-medium transition-colors"
                  >
                    Privacy Policy
                  </a>
                </p>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
