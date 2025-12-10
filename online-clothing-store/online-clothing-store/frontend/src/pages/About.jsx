import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewslatterBox from "../components/Newslaterbox";

const About = () => {
  return (
    <div className="bg-[#f9f9f9] text-gray-800">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 py-12">
        {/* --- Hero Section --- */}
        <div className="text-center mb-16">
          <Title text1={"ABOUT"} text2={"US"} />
          <p className="mt-4 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            FashionHub isn’t just about clothing — it’s about confidence, style,
            and the story you tell through what you wear.
          </p>
        </div>

        {/* --- Main Content --- */}
        <div className="my-10 flex flex-col md:flex-row gap-12 items-center">
          <img
            className="w-full md:max-w-[480px] rounded-xl shadow-md object-cover"
            src={assets.about_img}
            alt="FashionHub Studio"
          />
          <div className="flex flex-col justify-center gap-6 md:w-1/2 text-gray-700">
            <p className="text-lg leading-relaxed">
              Founded in 2020,{" "}
              <span className="font-semibold text-black">FashionHub</span> was
              born with a simple idea — make premium fashion accessible to
              everyone. We blend classic design with modern aesthetics to create
              looks that inspire confidence.
            </p>
            <p className="text-lg leading-relaxed">
              From minimal everyday essentials to bold statement pieces, our
              curated collections reflect the individuality of every customer.
              Each product is crafted with care, tested for quality, and built
              to last — because fashion should feel as good as it looks.
            </p>

            <div className="bg-[#fff8e5] border border-[#f3e6a4] p-6 rounded-xl shadow-sm">
              <h3 className="text-xl font-bold text-black mb-2">Our Mission</h3>
              <p className="text-base text-gray-700 leading-relaxed">
                To redefine everyday fashion by offering versatile, sustainable,
                and high-quality apparel that empowers people to express their
                true selves — confidently, stylishly, and responsibly.
              </p>
            </div>
          </div>
        </div>

        {/* --- Why Choose Us Section --- */}
        <div className="text-center mt-20 mb-12">
          <Title text1={"WHY"} text2={"CHOOSE US"} />
          <p className="mt-3 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            We’re more than a clothing brand — we’re a community built around
            trust, quality, and modern lifestyle.
          </p>
        </div>

        {/* --- Feature Cards --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 bg-white rounded-2xl overflow-hidden shadow-md">
          {/* Quality Assurance */}
          <div className="p-8 flex flex-col items-start gap-4 hover:bg-[#fffbe6] transition-all duration-300 border-b md:border-b-0 md:border-r border-gray-100">
            <div className="bg-[#E6C744] p-3 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-black"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <h4 className="text-lg font-semibold text-black">
              Premium Quality
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Every piece is made with precision — from fabric selection to
              final stitching — ensuring comfort, durability, and an unmatched
              finish.
            </p>
          </div>

          {/* Convenience */}
          <div className="p-8 flex flex-col items-start gap-4 hover:bg-[#fffbe6] transition-all duration-300 border-b md:border-b-0 md:border-r border-gray-100">
            <div className="bg-[#E6C744] p-3 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-black"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                />
              </svg>
            </div>
            <h4 className="text-lg font-semibold text-black">Easy Shopping</h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Explore curated styles online anytime or in-store. Enjoy fast
              shipping, secure payments, and easy returns — designed for
              convenience.
            </p>
          </div>

          {/* Customer Service */}
          <div className="p-8 flex flex-col items-start gap-4 hover:bg-[#fffbe6] transition-all duration-300">
            <div className="bg-[#E6C744] p-3 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-black"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"
                />
              </svg>
            </div>
            <h4 className="text-lg font-semibold text-black">
              Customer Support
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Our team is always here to help — from product advice to order
              tracking. We value every customer like part of our own brand.
            </p>
          </div>
        </div>
      </div>

      {/* --- Newsletter Section --- */}
      <NewslatterBox />
    </div>
  );
};

export default About;
