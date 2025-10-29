import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const ContactUSSection = () => {
  const { ref: formRef, inView: formInView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const { ref: mapRef, inView: mapInView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-blue-50 text-gray-800 flex flex-col" dir="ltr">
      <section className="flex flex-col lg:flex-row justify-between items-start gap-10 px-10 py-20 max-w-7xl mx-auto w-full">
        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl font-bold text-blue-600 mb-10 w-full text-center"
        >
          تواصل معنا
        </motion.h2>

        {/* Form + Map Section */}
        <div className="flex-1 flex flex-col lg:flex-row gap-6 w-full">
          {/* Contact Form */}
          <motion.div
            ref={formRef}
            initial={{ opacity: 0, x: -80 }}
            animate={formInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1 }}
            className="flex-1 bg-white shadow-xl rounded-2xl p-8 border border-gray-200 text-left"
          >
            <h3 className="text-2xl font-semibold text-center text-blue-600 mb-6">أرسل رسالة</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("✅ تم إرسال الرسالة بنجاح!");
                e.target.reset();
              }}
              className="flex flex-col gap-4"
            >
              <input
                type="text"
                placeholder="الاسم الكامل"
                required
                className="p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition text-left"
              />
              <input
                type="email"
                placeholder="البريد الإلكتروني"
                required
                className="p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition text-left"
              />
              <textarea
                rows="5"
                placeholder="اكتب رسالتك هنا..."
                required
                className="p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition resize-none text-left"
              ></textarea>
              <button
                type="submit"
                className="bg-gradient-to-r from-blue-500 to-blue-700 text-white py-3 rounded-xl hover:opacity-90 transition text-lg font-semibold"
              >
                إرسال
              </button>
            </form>
          </motion.div>

          {/* Map */}
          <motion.div
            ref={mapRef}
            initial={{ opacity: 0, x: 80 }}
            animate={mapInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1 }}
            className="flex-1 rounded-2xl overflow-hidden shadow-xl border border-gray-200"
          >
            <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3454.2904301780043!2d31.276937275536707!3d29.963294074971853!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145847c21cfecf6d%3A0xf5973e1a14de80a1!2sNew%20Maadi!5e0!3m2!1sen!2seg!4v1696845200000!5m2!1sen!2seg"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "420px" }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default  ContactUSSection;

