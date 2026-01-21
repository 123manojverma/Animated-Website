import videoFile from "../../assets/69496b2d.mp4";

const Video = () => {
  return (
    <div className="w-full h-full">
        <video
      className="w-full h-full object-cover"
      src={videoFile}
      autoPlay
      loop
      muted
    />
    </div>
  );
};

export default Video;
