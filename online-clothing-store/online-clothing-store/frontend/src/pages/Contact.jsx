import { assets } from "../assets/assets";
import Title from "../components/Title";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fdfdfd] to-[#f7f7f7] py-12 px-6 sm:px-10 lg:px-16">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <Title text1={"CONTACT"} text2={"US"} />
          <p className="mt-4 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            We’d love to hear from you. Whether it’s support, feedback, or a
            partnership inquiry — drop us a message anytime.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="flex flex-col md:flex-row gap-10 items-center bg-white p-8 rounded-2xl shadow-md border border-[#eaeaea]">
          {/* Left Side - Image */}
          <img
            className="w-full md:w-1/2 rounded-xl object-cover shadow-sm"
            src={assets.contact_img}
            alt="Fashion Store Contact"
          />

          {/* Right Side - Info */}
          <div className="flex-1 flex flex-col justify-center gap-8">
            <div>
              <h2 className="text-3xl font-bold text-black mb-2">
                FashionHub Support
              </h2>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Your destination for trendsetting clothing and premium customer
                experience. Get in touch with our team — we’re here to help you
                7 days a week.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-5 text-gray-800">
              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="bg-[#E6C744] p-2 rounded-full flex items-center justify-center">
                  <svg
                    className="h-5 w-5 text-black"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-black">Our Studio</p>
                  <p className="text-gray-600 text-sm">
                    221B Style Avenue, Bengaluru, India
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="bg-[#E6C744] p-2 rounded-full flex items-center justify-center">
                  <svg
                    className="h-5 w-5 text-black"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-black">Call Us</p>
                  <p className="text-gray-600 text-sm">+91 98765 43210</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="bg-[#E6C744] p-2 rounded-full flex items-center justify-center">
                  <svg
                    className="h-5 w-5 text-black"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-black">Email</p>
                  <p className="text-gray-600 text-sm">
                    support@fashionhub.com
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <button className="mt-4 bg-black text-white text-sm font-medium py-3 px-6 rounded-lg hover:bg-[#E6C744] hover:text-black transition-all duration-300">
              Send a Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
