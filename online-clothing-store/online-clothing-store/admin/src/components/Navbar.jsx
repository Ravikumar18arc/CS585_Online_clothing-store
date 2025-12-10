/* eslint-disable react/prop-types */
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
const Navbar = ({ setToken }) => {
  const navigate = useNavigate();
  return (
    <div className="flex items-center py-2 px-[4%] justify-between">
      <div className="flex items-center gap-3">
        <img className="w-[max(10%,110px)]" src={assets.logo} alt="logo" />
        <p className="bg-[#faeb92] px-[5px] py-[2px] rounded font-semibold text-[10px]">
          Admin Panel
        </p>
      </div>
      <button
        onClick={() => {
          setToken("");

          // redirect to login
          navigate("/login");
        }}
        className="bg-black text-white px-5 py-2 sm:px-7 rounded-sm text-xs sm:text-sm"
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;
