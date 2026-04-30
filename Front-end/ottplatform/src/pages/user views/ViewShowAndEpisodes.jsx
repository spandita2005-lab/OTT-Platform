import { Container,CardMedia, CardContent, Typography, Card, Button, TextField, Grid } from "@mui/material";
import { useEffect,useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/apiConfiguration";

function ViewShowAndEpisodes()
{
const [show,setShow] =useState([])
const [episodes,setEpisodes] =useState([])
const [results,setResults] =useState([])
const [epno,setEpno] = useState("");
const { id } =useParams()
const navigate =useNavigate();
useEffect(()=> {
        api.get(`/catalogue/view/${id}`).then(res=>setShow(res.data));
        api.get(`/episode/show/${id}`).then(res=>setEpisodes(res.data));  
    },[])
const searchEpisode = () => {
    api.get(`/episode/search/${id}?epno=${epno}`).then(res => { setResults([res.data]);})
    .catch(err => {
      alert(err.response?.data?.message || "Episode not found!");});
};
return (
    <Container sx={{mt : 8}}>
        <CardMedia
              component="img"
              image={`http://localhost:8080${show.thumbnail}`}
              alt={show.name}
              sx={{
                width: "100%",
                height: "auto",
                maxHeight: 400,
                objectFit: "contain",
                borderRadius: 2,
                backgroundColor: "#000"
               }}
              />
            <CardContent>
                <Typography variant="h5" >
                    {show.name}
                </Typography>
                <Typography variant="body2" color="white">
                    Status:{show.status}
                </Typography>
                <Typography variant="body2" color="white">
                    Year of release:{show.year}
                </Typography>
                <Typography variant="body2" color="white">
                    Country of release:{show.country}
                </Typography>
                <Typography variant="body2" color="white">
                    Language:{show.language}
                </Typography>
                <Typography variant="body2" color="white">
                    Genre:{show.genre}
                </Typography>
                <Typography variant="body2" color="white">
                    Description:{show.description}
                </Typography>
            </CardContent>
            <Card sx={{height:"100%",backgroundColor: "#121212", color: "white"}} style={{margintop : "600px"}}>
                <div style={{ marginTop: "100px", textAlign: "center" }}>
                        <TextField
                          label="Search Episode"
                          variant="outlined"
                          value={epno}
                          onChange={(e)=>setEpno(e.target.value)}
                           sx={{ mr: 2, width: "300px",input: { color: "white" },"& .MuiInputLabel-root": {color: "white"},
                "& .MuiInputLabel-root.Mui-focused": { color: "white"},
                "& .MuiOutlinedInput-root": { "& fieldset": {borderColor: "white"}}}}
                         />
                         <Button variant="contained" sx={{color:"white",backgroundColor:"#530475"}}
                         onClick={searchEpisode}>SEARCH </Button>
                         <Grid container spacing={12} marginTop={8} marginLeft={8}>
                            {results.map((r)=> (
                                <Grid item xs={12} sm={6} md={4} key={r.id}>
                                 <Card sx={{ height: "100%" }} style={{margintop : "400px"}}>
                                <CardContent>
                                    <Button variant="outlined" sx={{ mt: 2, color:"#530475",borderColor:"#530475"}}
                                    onClick={()=>navigate(`/play/${r.id}`)}>
                                        {r.epno}
                                    </Button>
                                </CardContent>
                            </Card>
                            </Grid>
                            ))}
                         </Grid>
                </div>
                 <Grid container spacing={16} marginTop={6} marginLeft={6}>
                    {episodes.map((ep)=> (
                        <Grid item xs={12} sm={6} md={4} key={ep.id}>
                            <Card sx={{ height: "100%"}} style={{margintop : "600px"}}>
                                <CardContent>
                                    <Button variant="outlined" sx={{ mt: 2, color:"#530475",borderColor:"#530475"}}
                                    onClick={()=>navigate(`/play/${ep.id}`)}>
                                        {ep.epno}
                                    </Button>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                 </Grid>
            </Card>
    </Container>
)
}
export default ViewShowAndEpisodes;