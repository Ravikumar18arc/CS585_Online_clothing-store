const NewslatterBox = () => {
  const onsubmithandler = (event) => {
    event.preventDefault();
  };

  return (
    <div className="bg-gradient-to-r from-[#ffffff] to-[#C2C8DA] py-12 px-6 rounded-t-xl shadow-md border border-gray-300">
      <div className="max-w-4xl mx-auto text-center">
        <h3 className="text-3xl md:text-4xl font-bold text-black mb-4">
          Join Our <span className="text-[#E6C744]">Style Community</span>
        </h3>
        <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed">
          Subscribe to get early access to new drops, exclusive discounts, and
          insider updates on the latest trends — straight to your inbox.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-grow px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#E6C744]"
          />
          <button
            onClick={onsubmithandler}
            className="bg-[#E6C744] hover:bg-[#d4b635] text-black font-semibold px-6 py-3 rounded-lg transition-all duration-300 whitespace-nowrap"
          >
            Subscribe
          </button>
        </div>

        <p className="text-xs text-gray-600 mt-4">
          No spam. Just good vibes and better style.
        </p>
      </div>
    </div>
  );
};

export default NewslatterBox;
