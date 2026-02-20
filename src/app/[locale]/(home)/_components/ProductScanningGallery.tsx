'use client';

import Image from 'next/image';
import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';

type ProductScanningGalleryProps = {
  images: string[];
};

export function ProductScanningGallery({ images }: ProductScanningGalleryProps) {
  return (
    <div className="relative w-full overflow-hidden">
      <Swiper
        modules={[Autoplay, Pagination]}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={1}
        spaceBetween={16}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        loop={true}
        className="!pb-12 sm:!pb-16"
        breakpoints={{
          // Mobile: 1 slide
          0: {
            slidesPerView: 1,
            spaceBetween: 16,
          },
          // Small tablets: 1 slide
          480: {
            slidesPerView: 1,
            spaceBetween: 18,
          },
          // Tablets: 1 slide
          640: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          // Large tablets: 1.1 slides
          768: {
            slidesPerView: 1.1,
            spaceBetween: 24,
          },
          // Desktop: 1.5 slides
          1024: {
            slidesPerView: 1.5,
            spaceBetween: 32,
          },
          // Large desktop: 2 slides
          1536: {
            slidesPerView: 2,
            spaceBetween: 40,
          },
        }}
      >
        {images.map((image, index) => (
          <SwiperSlide key={image} className="!flex !items-center !justify-center">
            <div className="relative mx-auto aspect-[3/2] w-[280px] max-w-full overflow-hidden rounded-lg shadow-lg transition-transform duration-300 hover:scale-[1.02] sm:w-[320px] sm:rounded-xl sm:shadow-xl md:w-[380px] md:rounded-2xl md:shadow-2xl lg:w-[450px] xl:w-[500px] 2xl:w-[550px]">
              <Image
                src={image}
                alt={`Product scanning example ${index + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 280px, (max-width: 768px) 320px, (max-width: 1024px) 380px, 450px"
                priority={index === 0}
              />
              {/* Gradient overlay for better visual effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
