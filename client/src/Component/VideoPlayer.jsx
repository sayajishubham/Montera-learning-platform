import React, { useEffect, useRef, useState } from "react";
import { PlayCircle, CirclePause, ClockFading } from "lucide-react";
export default function VideoPlayer({ video }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLine, setTimeLine] = useState(0);
  const [vol, setVol] = useState(1);
  //   const [fullScreen, setFullScreen] = useState(false);

  const displayVideo = (videoSrc) => {
    const videoPath = videoSrc.path.split("uploads\\")[1];
    return `http://localhost:8080/${videoPath}`;
  };
  const togglePlay = () => {
    if (!videoRef.current) return;

    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const timeBar = () => {
    const video = videoRef.current;
    if (!video) return;
    const per = (video.currentTime / video.duration) * 100;
    setTimeLine(per);
  };
  const changeTimeLine = (e) => {
    const video = videoRef.current;
    if (!video) return;
    const changeTime = (e.target.value / 100) * video.duration;
    video.currentTime = changeTime;
    setTimeLine(e.target.value);
  };
  const handleVolume = (e) => {
    const video = videoRef.current;
    if (!video) return;
    const volume = e.target.value;
    video.volume = volume;
    setVol(volume);
  };

  //   const handleVolumeUp = (e) => {
  //     const video = videoRef.current;
  //     const volume = video.volume++;

  //     setVol(volume);
  //   };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleFinish = () => {
      setIsPlaying(false);
      setTimeLine(0);
    };

    // document.addEventListener("keyup", handleVolumeUp);
    video.addEventListener("ended", handleFinish);
    return () => {
      video.removeEventListener("ended", handleFinish);
    };
  }, []);
  return (
    <div className="w-full relative h-full">
      <div className=" w-full h-[95%]">
        <video
          className="w-full h-full object-cover"
          ref={videoRef}
          onTimeUpdate={timeBar}
          src={displayVideo(video)}
        />
      </div>

      <div className="h-[5%]">
        <input
          className="'w-full "
          type="range"
          min="0"
          max="100"
          value={timeLine}
          onChange={changeTimeLine}
          style={{ width: "95%" }}
        />
      </div>
      <input
        className="absolute bottom-19 left-310 rotate-[90deg]"
        type="range"
        min="0"
        max="1"
        step="0.10"
        value={vol}
        onChange={handleVolume}
      />
      <div className="absolute left-[50%] bottom-[50%]">
        <button
          className="rounded-full bg-black/50 p-4 text-white hover:bg-black/70 transition"
          onClick={togglePlay}
        >
          {isPlaying ? (
            <CirclePause className="w-12 h-12" />
          ) : (
            <PlayCircle className="w-12 h-12" />
          )}
        </button>
      </div>
    </div>
  );
}
