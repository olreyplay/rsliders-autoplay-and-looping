import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function AutoLoopSlider() {
  return (
    <div style={{ width: "600px", margin: "40px auto" }}>
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        loop={true}
        spaceBetween={30}
        slidesPerView={1}
      >
        <SwiperSlide>
          <div style={slideStyle}>Slide 1</div>
        </SwiperSlide>
        <SwiperSlide>
          <div style={slideStyle}>Slide 2</div>
        </SwiperSlide>
        <SwiperSlide>
          <div style={slideStyle}>Slide 3</div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

const slideStyle = {
  height: "220px",
  background: "linear-gradient(135deg, #6366f1, #22d3ee)",
  color: "#ffffff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "28px",
  fontWeight: "600",
  borderRadius: "16px",
};
