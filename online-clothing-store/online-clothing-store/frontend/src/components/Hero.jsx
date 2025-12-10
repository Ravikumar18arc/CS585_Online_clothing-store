// import { assets } from "../assets/assets";

// function Hero() {
//   return (
//     <div className="flex flex-col sm:flex-row shadow-md rounded-xl">
//       {/* hero left side */}
//       <div className="w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0">
//         <div className="text-[#414141]">
//           <h1 className="text-3xl sm:text-4xl lg:text-5xl leading-relaxed prata-regular">
//             Ignite Your Fantastic
//             <br />
//             Imagination with Every
//             <br />
//             Page in it!
//           </h1>
//           <p className="py-4 text-sm md:text-base">
//             Your Gateway to a Boundless World of Literary Treasures,
//             <br />
//             Timeless Classics, and Emerging Authors -<br />
//             Every Book a New Adventure Waiting to Unfold
//           </p>
//           <div className="flex items-center gap-2">
//             <p className="font-semibold text-sm md:text-base">Explore Now</p>
//             <p className="w-8 md:w-11 h-[1px] bg-[#414141]"></p>
//           </div>
//         </div>
//       </div>
//       {/* hero right side */}
//       <img
//         className="w-full sm:w-1/2"
//         src={assets.hero_img}
//         alt="Books and reading"
//       />
//     </div>
//   );
// }

// export default Hero;

import { assets } from "../assets/assets";

const Hero = () => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between rounded-xl shadow-md bg-white overflow-hidden">
      {/* Left side text */}
      <div className="w-full sm:w-1/2 flex flex-col items-start justify-center px-6 sm:px-12 py-10 sm:py-0 text-[#222]">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
          LET’S <br />
          <span className="text-black font-extrabold">
            EXPLORE{" "}
            <span className="bg-yellow-300 px-3 py-2  inline-block">
              UNIQUE
            </span>
          </span>
          <br />
          CLOTHES.
        </h1>

        <p className="mt-4 text-sm sm:text-base text-gray-600">
          Live for Influential and Innovative fashion!
        </p>

        <button className="mt-6 bg-black text-white text-sm sm:text-base px-6 py-3 rounded-md hover:bg-gray-900 transition">
          Shop Now
        </button>
      </div>

      {/* Right side creative graphics */}
      <div className="w-full sm:w-1/2 flex justify-center items-center bg-gradient-to-br from-purple-50 via-white to-blue-50 p-8 sm:p-12 relative min-h-[500px]">
        {/* Decorative star top-left */}
        <div className="absolute top-8 left-8 w-12 h-12">
          <svg viewBox="0 0 50 50" className="w-full h-full fill-yellow-400">
            <path d="M25,2 L28,18 L42,10 L32,22 L48,25 L32,28 L42,40 L28,32 L25,48 L22,32 L8,40 L18,28 L2,25 L18,22 L8,10 L22,18 Z" />
          </svg>
        </div>

        {/* Decorative star bottom-left */}
        <div className="absolute bottom-20 left-12 w-8 h-8">
          <svg viewBox="0 0 50 50" className="w-full h-full fill-yellow-300">
            <path d="M25,2 L28,18 L42,10 L32,22 L48,25 L32,28 L42,40 L28,32 L25,48 L22,32 L8,40 L18,28 L2,25 L18,22 L8,10 L22,18 Z" />
          </svg>
        </div>

        {/* Hand-drawn style decoration */}
        <div className="absolute top-16 right-20 w-24 h-16">
          <svg viewBox="0 0 100 50" className="w-full h-full">
            <path
              d="M10,25 Q30,10 50,25 T90,25"
              stroke="#6366f1"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Decorative lines bottom-right */}
        <div className="absolute bottom-12 right-16 w-16 h-16">
          <svg
            viewBox="0 0 60 60"
            className="w-full h-full stroke-black"
            strokeWidth="3"
          >
            <line x1="30" y1="10" x2="30" y2="30" />
            <line x1="15" y1="22" x2="30" y2="30" />
            <line x1="45" y1="22" x2="30" y2="30" />
            <line x1="10" y1="38" x2="30" y2="30" />
            <line x1="50" y1="38" x2="30" y2="30" />
          </svg>
        </div>

        {/* Main large image with yellow background shape */}
        <div className="relative z-10">
          <div className="relative w-[280px] h-[380px] sm:w-[320px] sm:h-[420px]">
            {/* Large yellow pill/cylindrical shape behind */}
            <div className="absolute top-0 left-0 w-[280px] h-[340px] bg-yellow-400 rounded-full shadow-2xl"></div>
            {/* Main image popping out */}
            <div className="absolute top-4 left-4 w-[260px] h-[320px] rounded-full overflow-hidden shadow-2xl z-10">
              <img
                src={assets.hero_img}
                alt="Fashion Model"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Purple pill shape - top right */}
            <div className="absolute -top-8 right-[-50px] w-[140px] h-[200px] bg-purple-400 rounded-full shadow-xl"></div>
            {/* Purple image popping out */}
            <div className="absolute -top-4 right-[-45px] w-[130px] h-[180px] rounded-full overflow-hidden shadow-xl z-10">
              <img
                src={assets.hero_img}
                alt="Fashion Style"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Blue pill shape - bottom right */}
            <div className="absolute bottom-[-10px] right-[-70px] w-[170px] h-[240px] bg-blue-300 rounded-full shadow-xl"></div>
            {/* Blue image popping out */}
            <div className="absolute bottom-0 right-[-60px] w-[155px] h-[220px] rounded-full overflow-hidden shadow-xl z-10">
              <img
                src={assets.hero_img}
                alt="Fashion Trend"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
