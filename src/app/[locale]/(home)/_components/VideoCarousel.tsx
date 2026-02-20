'use client';

import { Autoplay, EffectFade } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade';

type VideoCarouselProps = {
  videos: string[];
  autoplayDelay?: number;
};

export function VideoCarousel({ videos, autoplayDelay = 5000 }: VideoCarouselProps) {
  return (
    <div className="absolute inset-0 z-0">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        autoplay={{
          delay: autoplayDelay,
          disableOnInteraction: false,
        }}
        loop={true}
        speed={1000}
        className="h-full w-full"
      >
        {videos.map((video, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-full w-full">
              <video
                className="h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
              >
                <source src={video} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              {/* Overlay for better text readability */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0a0e27]/60 via-[#1a1f3a]/50 to-[#0a0e27]/60" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
