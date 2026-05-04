import wasteImg from "../assets/waste.jpg";
import { useNavigate } from "react-router-dom";

const Hero = () => {

  const navigate = useNavigate();

  return (
    <section className="bg-[#3b557e] min-h-[90vh] px-10 py-20 flex items-center">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center w-full">

        {/* Left Content */}
        <div className="text-white">
          <h1 className="text-5xl font-extrabold leading-tight">
            Better Solutions For The <br />
            Waste Around You!
          </h1>

          <p className="text-lg text-gray-200 mt-6">
            Keep our Environment Healthy
          </p>

          <div className="flex items-center gap-6 mt-10">
            
            <button
              onClick={() => navigate("/video")}
              className="bg-sky-400 hover:bg-sky-500 text-white px-8 py-3 rounded-full font-semibold"
            >
              Get Started
            </button>

            <button
              onClick={() => navigate("/video")}
              className="flex items-center gap-2 text-white font-medium"
            >
              <span className="w-10 h-10 flex items-center justify-center border-2 border-white rounded-full">
                ▶
              </span>
              Watch Video
            </button>

          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src={wasteImg}
            alt="Waste Management"
            className="rounded-md shadow-lg max-w-full"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;