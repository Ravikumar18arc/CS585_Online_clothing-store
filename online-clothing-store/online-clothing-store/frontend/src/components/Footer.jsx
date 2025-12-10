// import { assets } from "../assets/assets";

// const Footer = () => {
//   return (
//     <div className="bg-white pt-12">
//       <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-gray-700">
//         {/* Company Section */}
//         <div>
//           <h3 className="text-lg font-bold mb-4">COMPANY</h3>
//           <ul className="space-y-3">
//             <li>
//               <a href="#" className=" hover:text-gray-900">
//                 HOME
//               </a>
//             </li>
//             <li>
//               <a href="#" className="hover:text-gray-900">
//                 ABOUT US
//               </a>
//             </li>
//             <li>
//               <a href="#" className="hover:text-gray-900">
//                 ExPLORE COLLECTIONS
//               </a>
//             </li>
//             <li>
//               <a href="#" className="hover:text-gray-900">
//                 NEW RELEASE
//               </a>
//             </li>
//             <li>
//               <a href="#" className="hover:text-gray-900">
//                 CONTACT US
//               </a>
//             </li>
//           </ul>
//         </div>

//         {/* Important Links Section */}
//         <div>
//           <h3 className="text-lg font-bold mb-4">IMPORTANT LINKS</h3>
//           <ul className="space-y-3">
//             <li>
//               <a href="#" className="hover:text-gray-900">
//                 Privacy Policy
//               </a>
//             </li>
//             <li>
//               <a href="#" className="hover:text-gray-900">
//                 FAQs
//               </a>
//             </li>
//             <li>
//               <a href="#" className="hover:text-gray-900">
//                 Terms of Service
//               </a>
//             </li>
//           </ul>
//         </div>

//         {/* Logo and Description */}
//         <div className="flex flex-col items-start md:items-end">
//           <img src={assets.logo} alt="BookHouse Logo" className="h-10 mb-4" />
//           <p className="text-sm text-gray-600 mb-4 text-left md:text-right">
//             Your gateway to a world of style. Discover fresh collections and
//             timeless essentials with Fashion.
//           </p>
//         </div>
//       </div>

//       {/* Horizontal Line - Only on larger screens */}
//       <div className="mt-12">
//         <hr className="border-gray-200" />
//         <p className="text-xs text-gray-500 text-center py-4">
//           © {new Date().getFullYear()} fashion. All Rights Reserved.
//           <br />
//           <span className="inline-block mt-1">
//             <a href="#" className="hover:underline">
//               Privacy
//             </a>{" "}
//             |{" "}
//             <a href="#" className="hover:underline">
//               Terms of Service
//             </a>
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Footer;
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* --- Company Section --- */}
        <div>
          <h3 className="text-lg font-semibold text-[#E6C744] mb-4 tracking-wide">
            COMPANY
          </h3>
          <ul className="space-y-3 text-gray-300 text-sm">
            <li>
              <a href="#" className="hover:text-[#E6C744] transition-colors">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#E6C744] transition-colors">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#E6C744] transition-colors">
                Explore Collections
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#E6C744] transition-colors">
                New Arrivals
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#E6C744] transition-colors">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* --- Important Links --- */}
        <div>
          <h3 className="text-lg font-semibold text-[#E6C744] mb-4 tracking-wide">
            SUPPORT
          </h3>
          <ul className="space-y-3 text-gray-300 text-sm">
            <li>
              <a href="#" className="hover:text-[#E6C744] transition-colors">
                FAQs
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#E6C744] transition-colors">
                Shipping & Returns
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#E6C744] transition-colors">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#E6C744] transition-colors">
                Terms of Service
              </a>
            </li>
          </ul>
        </div>

        {/* --- Brand Section --- */}
        <div className="flex flex-col items-start md:items-end">
          <img
            src={assets.logo}
            alt="FashionHub Logo"
            className="h-10 mb-4 brightness-0 invert"
          />
          <p className="text-sm text-gray-400 mb-6 max-w-xs text-left md:text-right">
            Redefining fashion with style that speaks confidence. Explore new
            trends, bold looks, and essentials built for everyday wear.
          </p>
          <div className="flex space-x-4">
            <a
              href="#"
              className="p-2 bg-[#E6C744] rounded-full hover:bg-white transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 text-black"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 5.006 3.663 9.127 8.438 9.878v-6.987H7.898v-2.89h2.54V9.797c0-2.507 1.493-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562v1.875h2.773l-.443 2.89h-2.33v6.987C18.337 21.127 22 17.006 22 12z" />
              </svg>
            </a>
            <a
              href="#"
              className="p-2 bg-[#E6C744] rounded-full hover:bg-white transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 text-black"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M23.954 4.569c-.885.392-1.83.656-2.825.775 1.015-.608 1.794-1.572 2.163-2.723-.951.564-2.005.974-3.127 1.195a4.515 4.515 0 00-7.691 4.118c-3.75-.187-7.078-1.982-9.298-4.707a4.518 4.518 0 001.398 6.027A4.473 4.473 0 012.8 8.72v.056a4.514 4.514 0 003.62 4.425 4.53 4.53 0 01-2.027.076 4.517 4.517 0 004.215 3.133A9.065 9.065 0 012 19.54a12.787 12.787 0 006.92 2.03c8.3 0 12.843-6.873 12.843-12.835 0-.195-.004-.39-.013-.583a9.128 9.128 0 002.202-2.321z" />
              </svg>
            </a>
            <a
              href="#"
              className="p-2 bg-[#E6C744] rounded-full hover:bg-white transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 text-black"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.055 1.972.24 2.43.403a4.91 4.91 0 011.675 1.09 4.916 4.916 0 011.09 1.675c.163.458.348 1.26.403 2.43.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.055 1.17-.24 1.972-.403 2.43a4.91 4.91 0 01-1.09 1.675 4.916 4.916 0 01-1.675 1.09c-.458.163-1.26.348-2.43.403-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.055-1.972-.24-2.43-.403a4.91 4.91 0 01-1.675-1.09 4.916 4.916 0 01-1.09-1.675c-.163-.458-.348-1.26-.403-2.43C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.055-1.17.24-1.972.403-2.43A4.91 4.91 0 013.726 3.05a4.916 4.916 0 011.675-1.09c.458-.163 1.26-.348 2.43-.403C8.416 1.75 8.796 1.737 12 1.737m0-1.737C8.741 0 8.332.012 7.052.07 5.773.128 4.802.308 4.05.547a6.523 6.523 0 00-2.355 1.51A6.523 6.523 0 00.547 4.05C.308 4.802.128 5.773.07 7.052.012 8.332 0 8.741 0 12c0 3.259.012 3.668.07 4.948.058 1.279.238 2.25.477 3.002a6.523 6.523 0 001.51 2.355 6.523 6.523 0 002.355 1.51c.752.239 1.723.419 3.002.477 1.279.058 1.688.07 4.948.07s3.668-.012 4.948-.07c1.279-.058 2.25-.238 3.002-.477a6.523 6.523 0 002.355-1.51 6.523 6.523 0 001.51-2.355c.239-.752.419-1.723.477-3.002.058-1.279.07-1.688.07-4.948s-.012-3.668-.07-4.948c-.058-1.279-.238-2.25-.477-3.002a6.523 6.523 0 00-1.51-2.355A6.523 6.523 0 0019.95.547C19.198.308 18.227.128 16.948.07 15.668.012 15.259 0 12 0z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* --- Divider & Copyright --- */}
      <div className="mt-10 border-t border-gray-800 pt-6 text-center">
        <p className="text-gray-400 text-xs">
          © {new Date().getFullYear()} FashionHub. All Rights Reserved.
        </p>
        <p className="text-gray-500 text-xs mt-2">
          <a href="#" className="hover:text-[#E6C744]">
            Privacy Policy
          </a>{" "}
          |{" "}
          <a href="#" className="hover:text-[#E6C744]">
            Terms of Service
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
