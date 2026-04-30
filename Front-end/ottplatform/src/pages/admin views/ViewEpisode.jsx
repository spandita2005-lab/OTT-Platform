import {
Table, TableBody, TableCell, TableContainer,
TableHead, TableRow, Paper, Button
} from "@mui/material";

import { useState } from "react";
import { useEffect  } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import api from "../../api/apiConfiguration";

function ViewEpisode()
{
   const [episodes, setEpisodes] = useState([]);
   const {catalogueId} =useParams();
   useEffect(() => {
api.get(`/episode/show/${catalogueId}`).then(res => setEpisodes(res.data));
}, [catalogueId]);
const navigate =useNavigate();
const deleteEpisode = async(id)=> { 
  try {
     api.delete(`/episode/delete/${id}`).then(res => setEpisodes((res.data)));
     alert("Episode deleted!");
  }catch(err){
    alert("Admin access only!");
  }      
    };
  return(
    <>
    <div style={{ width: "100%", marginTop: "50px", textAlign: "left", marginLeft: "200px"}}>
    <Button variant="contained" sx={{color:"white", backgroundColor:"#191970"}}
    onClick={() => navigate (`/dashboard/search/${catalogueId}`)}>Search Episode</Button>
    </div>
<TableContainer sx={{mt:2,overflowX: "auto" }} component={Paper}>
<Table size="small">
<TableHead>
<TableRow>
<TableCell>ID</TableCell>
<TableCell>Episode Number</TableCell>
<TableCell>Episode Url</TableCell>
<TableCell align="center">Play Episode</TableCell>
<TableCell align="center">Actions</TableCell>
</TableRow>
</TableHead>
<TableBody>
  {episodes.map((ep) => (
<TableRow key={ep.id}>
<TableCell>{ep.id}</TableCell>
<TableCell>{ep.epno}</TableCell>
<TableCell>{ep.url}</TableCell>
<TableCell align="center">
<Button size="small" variant="contained" sx={{color:"white", backgroundColor:"#191970"}}
onClick={()=>navigate(`/play/${ep.id}`)}>Play</Button>
</TableCell>
<TableCell align="center">
<Button size="small" variant="outlined" sx={{color:"#191970", borderColor:"#191970"}}
onClick={()=>navigate(`/dashboard/updateEpisode/${ep.id}`)}>Update</Button>
<Button size="small" color="error" sx={{ ml: 1 }}
onClick={()=>deleteEpisode(ep.id)}>Delete</Button>
</TableCell>
</TableRow>
))}
</TableBody>
</Table>
</TableContainer>
</>
    )
}
export default ViewEpisode;