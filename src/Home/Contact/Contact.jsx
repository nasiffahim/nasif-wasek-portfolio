import React, { useState } from "react";
import {
  Mail,
  Phone,
  MessageCircle,
  Send,
  MapPin,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus("error");
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await emailjs.send(
        "service_yudtvup",
        "template_29p15qs",
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_name: "Nasif Wasek Fahim",
        },
        "0r7JruG0GGGa6qWmA"
      );

      if (result.status === 200) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      }
    } catch (error) {
      console.error("Email sending failed:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: "nasif.wasek@gmail.com",
      href: "mailto:nasif.wasek@gmail.com",
      color: "from-teal-500 to-slate-600",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+8801724092846",
      href: "tel:+8801724092846",
      color: "from-slate-600 to-teal-500",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "+8801303119088",
      href: "https://wa.me/01303119088",
      color: "from-teal-600 to-slate-500",
    },
    {
      icon: MapPin,
      label: "Address",
      value: "Shewrapara, Mirpur, Dhaka, Bangladesh",
      href: "https://maps.app.goo.gl/mxfihjMSgkjdz1W67",
      color: "from-slate-500 to-teal-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-white via-teal-200 to-slate-200 bg-clip-text text-transparent">
            Get In Touch
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Ready to bring your ideas to life? Let's collaborate and create
            something extraordinary together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="backdrop-blur-xl bg-white/5 rounded-3xl p-8 border border-white/10 shadow-2xl">
              <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-teal-500 to-slate-600 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                Contact Information
              </h2>

              <div className="space-y-6">
                {contactMethods.map((method, index) => {
                  const IconComponent = method.icon;
                  return (
                    <a
                      key={index}
                      href={method.href}
                      className="group flex items-center gap-4 p-4 rounded-2xl backdrop-blur-sm bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105"
                    >
                      <div
                        className={`w-14 h-14 rounded-xl bg-gradient-to-r ${method.color} flex items-center justify-center group-hover:shadow-lg group-hover:shadow-teal-500/25 transition-all duration-300`}
                      >
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm font-medium">
                          {method.label}
                        </p>
                        <p className="text-white text-lg font-semibold group-hover:text-teal-300 transition-colors">
                          {method.value}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>

              {/* Availability Status */}
              <div className="mt-8 p-4 rounded-2xl bg-gradient-to-r from-teal-500/20 to-slate-500/20 border border-teal-500/20">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-3 h-3 bg-teal-400 rounded-full"></div>
                    <div className="absolute inset-0 w-3 h-3 bg-teal-400 rounded-full animate-ping opacity-75"></div>
                  </div>
                  <div>
                    <p className="text-teal-300 font-semibold">
                      Available for projects
                    </p>
                    <p className="text-teal-200 text-sm">
                      Response time: Within 24 hours
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="backdrop-blur-xl bg-white/5 rounded-3xl p-8 border border-white/10 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-teal-500 to-slate-600 flex items-center justify-center">
                <Send className="w-5 h-5 text-white" />
              </div>
              Send a Message
            </h2>

            {submitStatus === "success" && (
              <div className="mb-6 p-4 rounded-2xl bg-teal-500/20 border border-teal-500/30 flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-teal-400" />
                <span className="text-teal-300">
                  Message sent successfully! I'll get back to you soon.
                </span>
              </div>
            )}

            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-300 font-medium mb-3">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full p-4 rounded-xl bg-white bg-opacity-5 border border-white border-opacity-10 placeholder-gray-400 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500 focus:ring-opacity-20 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-medium mb-3">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full p-4 rounded-xl bg-white bg-opacity-5 border border-white border-opacity-10 placeholder-gray-400 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500 focus:ring-opacity-20 transition-all"
                    placeholder="john@gmail.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-300 font-medium mb-3">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full p-4 rounded-xl bg-white bg-opacity-5 border border-white border-opacity-10 placeholder-gray-400 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500 focus:ring-opacity-20 transition-all"
                  placeholder="Project Collaboration"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-medium mb-3">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={5}
                  className="w-full p-4 rounded-xl bg-white bg-opacity-5 border border-white border-opacity-10 placeholder-gray-400 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500 focus:ring-opacity-20 transition-all resize-none"
                  placeholder="Tell me about your project or idea..."
                />
              </div>

              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="w-full p-4 rounded-xl bg-gradient-to-r from-teal-500 to-slate-600 text-white font-semibold hover:from-teal-600 hover:to-slate-700 focus:outline-none focus:ring-4 focus:ring-teal-500 focus:ring-opacity-50 transition-all duration-300 hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending Message...
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-3">
                    <Send className="w-5 h-5" />
                    Send Message
                  </div>
                )}
              </button>
            </div>

            {/* Additional Info */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-gray-400 text-sm text-center">
                Your information is secure and will never be shared with third
                parties.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 text-center">
          <div className="backdrop-blur-xl bg-white/5 rounded-3xl p-8 border border-white/10 shadow-2xl max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-teal-500 to-slate-600 flex items-center justify-center mb-4">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white font-semibold mb-2">
                  Quick Response
                </h3>
                <p className="text-gray-400 text-sm">
                  I typically respond within 24 hours
                </p>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-slate-600 to-teal-500 flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white font-semibold mb-2">
                  Quality Assured
                </h3>
                <p className="text-gray-400 text-sm">
                  Professional and reliable service
                </p>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-teal-600 to-slate-500 flex items-center justify-center mb-4">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white font-semibold mb-2">
                  Direct Communication
                </h3>
                <p className="text-gray-400 text-sm">
                  No middleman, straight to me
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
