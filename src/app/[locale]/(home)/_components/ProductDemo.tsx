'use client';

type ProductDemoProps = {
  videoSrc: string;
};

export function ProductDemo({ videoSrc }: ProductDemoProps) {
  return (
    <div className="relative mx-auto w-full max-w-sm overflow-hidden px-4 sm:max-w-md sm:px-0 lg:max-w-lg">
      {/* Video Container with Phone Frame Effect */}
      <div className="relative mx-auto w-full">
        {/* Phone Frame Shadow/Glow Effect */}
        <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-[#0066ff]/20 via-[#00d4aa]/20 to-[#0066ff]/20 blur-xl sm:-inset-3 sm:rounded-[2.5rem] sm:blur-2xl" />
        
        {/* Phone Frame */}
        <div className="relative rounded-[2rem] bg-gradient-to-br from-gray-900 to-gray-800 p-2 shadow-2xl sm:rounded-[2.5rem] sm:p-3">
          {/* Screen */}
          <div className="relative aspect-[9/16] overflow-hidden rounded-[1.5rem] bg-black sm:rounded-[2rem]">
            <video
              className="h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            >
              <source src={videoSrc} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          
          {/* Notch (optional, for more realistic phone look) */}
          <div className="absolute left-1/2 top-2 h-4 w-24 -translate-x-1/2 rounded-b-xl bg-gray-900 sm:top-3 sm:h-6 sm:w-32 sm:rounded-b-2xl" />
        </div>
      </div>
    </div>
  );
}

