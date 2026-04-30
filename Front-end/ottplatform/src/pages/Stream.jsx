import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import api from "../api/apiConfiguration"

function Stream()
{
    const { id } = useParams();
    const [ videoUrl,setVideoUrl] = useState("");
    useEffect(()=>{
        const playEpisode = async () => {
            try{
                const res = await api.get(`episode/play/${id}`,{ responseType  : "blob",});
                const url=URL.createObjectURL(res.data);
                setVideoUrl(url);
            }catch(err){
                alert("Unable to play episode");
            }
        };
        playEpisode();
    },[id]);

    return (
        <Box sx={{p:3,backgroundColor: "#121212",minHeight: "100vh"}}>
            <Typography variant="h5" mt={2} color="white">Now Playing...</Typography>
            {videoUrl && (
                <video 
                width="800"
                controls
                autoPlay
                style={{ borderRadius: "10px" }}
               src={videoUrl}/>
                )}
        </Box>
    )
}
export default Stream;