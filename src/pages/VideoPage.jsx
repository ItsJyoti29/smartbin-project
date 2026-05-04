import { useNavigate } from "react-router-dom";
import smartVideo from "../assets/smartbins.mp4";

const VideoPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center px-6">

      {/* Heading */}
      <h1 className="text-4xl text-white font-bold mb-8 text-center">
        Smart Garbage Monitoring System
      </h1>

      {/* Video */}
      <div className="w-full md:w-[70%] rounded-xl overflow-hidden shadow-2xl border border-green-500">
        <video
          controls
          autoPlay
          className="w-full"
        >
          <source src={smartVideo} type="video/mp4" />
        </video>
      </div>

      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
        className="mt-10 bg-sky-400 hover:bg-sky-500 text-white px-6 py-3 rounded-full font-semibold"
      >
        Back to Home
      </button>

    </div>
  );
};

export default VideoPage;