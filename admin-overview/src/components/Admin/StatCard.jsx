const StatCard = ({ title, value }) => {
  return (
    <div className="bg-[#11121b] rounded-xl border border-gray-800 p-6 hover:border-yellow-500 transition-all duration-300">

      <p className="text-gray-400 uppercase tracking-widest text-sm">
        {title}
      </p>

      <h2 className="text-4xl font-bold text-yellow-500 mt-4">
        {value}
      </h2>

    </div>
  );
};

export default StatCard;