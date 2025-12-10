/* eslint-disable react/prop-types */

const Title = ({ text1, text2 }) => {
  return (
    <div className="inline-flex gap-2 items-center mb-3">
      <h2 className="text-2xl sm:text-3xl font-bold">
        {text1}{" "}
        <span className="relative inline-block">
          <span className="relative z-10 text-gray-900">{text2}</span>
          <span
            className="absolute bottom-0 left-0 w-full h-3 bg-yellow-300"
            // style={{
            //   clipPath: "polygon(0% 40%, 100% 20%, 100% 100%, 0% 100%)",
            // }}
          ></span>
        </span>
      </h2>
      <div className="w-8 sm:w-12 h-[1px] sm:h-[2px] bg-gray-700"></div>
    </div>
  );
};

export default Title;
