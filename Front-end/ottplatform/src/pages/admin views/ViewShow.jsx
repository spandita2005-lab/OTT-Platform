import {
Table, TableBody, TableCell, TableContainer,
TableHead, TableRow, Paper, Button
} from "@mui/material";

import { useState } from "react";
import { useEffect  } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/apiConfiguration";

function ViewShow()
{
   const [shows, setShows] = useState([]);
   const navigate =useNavigate();
   useEffect(() => {
api.get("/catalogue/view").then(res => setShows(res.data));
}, []);
const removeShow = async(id)=> { 
  try {
     api.delete(`/catalogue/remove/${id}`).then(res => setShows((res.data)));
     alert("Show removed!");
  }catch(err){
    alert("Admin access only!");
  }      
    };

  return(
<TableContainer sx={{mt:2,overflowX: "auto"}} component={Paper}>
<Table size="small">
<TableHead>
<TableRow>
<TableCell>ID</TableCell>
<TableCell>Name</TableCell>
<TableCell>Description</TableCell>
<TableCell>Genre</TableCell>
<TableCell>Country</TableCell>
<TableCell>Language</TableCell>
<TableCell>Status</TableCell>
<TableCell>Year of Release</TableCell>
<TableCell>Type</TableCell>
<TableCell>Episodes Released</TableCell>
<TableCell align="center">Actions</TableCell>
</TableRow>
</TableHead>
<TableBody>
  {shows.map((s) => (
<TableRow key={s.id}>
<TableCell>{s.id}</TableCell>
<TableCell>{s.name}</TableCell>
<TableCell>{s.description}</TableCell>
<TableCell>{s.genre}</TableCell>
<TableCell>{s.country}</TableCell>
<TableCell>{s.language}</TableCell>
<TableCell>{s.status}</TableCell>
<TableCell>{s.year}</TableCell>
<TableCell>{s.type}</TableCell>
<TableCell>
<span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>{s.episodeCount}</span>
<Button size="small" variant="outlined" sx={{color:"#191970", borderColor:"#191970"}}
onClick={()=>navigate(`/dashboard/show/${s.id}`)}>Episodes</Button>
</TableCell>
<TableCell align="center">
<Button size="small" variant="outlined" sx={{color:"#191970", borderColor:"#191970"}}
onClick={()=>navigate(`/dashboard/update/${s.id}`)}>Update</Button>
<Button size="small" variant="outlined" sx={{color:"#191970", borderColor:"#191970"}}
onClick={()=>navigate(`/dashboard/upload/${s.id}`)}>Add Episode</Button>
<Button size="small" color="error" sx={{ ml: 1 }}
onClick={()=>removeShow(s.id)}>Remove</Button>
</TableCell>
</TableRow>
))}
</TableBody>
</Table>
</TableContainer>
 )
}
export default ViewShow;