import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination,Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import sliderimg1 from "../assets/sliderimg1.jpg";
import sliderimg2 from "../assets/sliderimg2.jpg";
import sliderimg3 from "../assets/sliderimg3.jpg";
import { Box } from "@mui/material";
function Carousel()
{
const images  = [sliderimg1,sliderimg2,sliderimg3];
return (
    <Box style={{padding:6}}>
    <Swiper
    modules={[Pagination,Autoplay]}
    autoplay={{ delay: 1000 }}
    loop={true}
    pagination={{clickable:true}}>
        {
            images.map((img,i) =>(
                <SwiperSlide key={i}>
                    <Box sx={{width:"100%",height:"240px",borderRadius:"16px",overflow:"hidden"}}>
                        <img
                    src={img}
                    alt="slider"
                    style={{
                        width:"100%",
                        height:"100%",
                        objectFit:"contain"
                    }}
                    />
                    </Box>
                    
                </SwiperSlide>
            ))}
    </Swiper>
    </Box>
)
}
export default Carousel;