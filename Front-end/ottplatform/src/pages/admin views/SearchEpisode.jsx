import {
Table, TableBody, TableCell, TableContainer,
TableHead, TableRow, Paper, Button, TextField
} from "@mui/material";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import api from "../../api/apiConfiguration";

function SearchEpisode()
{
const [epno,setEpno] = useState("");
const [results, setResults] = useState([]);
const {catalogueId} =useParams();
const navigate =useNavigate();

const handleSearch = ()=> { 
         api.get(`/episode/search/${catalogueId}?epno=${epno}`).then(res => { setResults([res.data]);})
         .catch(err => {
          alert(err.response?.data?.message || "Episode not found!");});      
    };
const deleteEpisode = async(id)=> { 
  try {
     api.delete(`/episode/delete/${id}`).then(res => setEpisodes((res.data)));
     alert("Episode deleted!");
  }catch(err){
    alert("Admin access only!");
  }      
    };

return (
    <>
    <div style={{ marginTop: "100px", textAlign: "center" }}>
        <TextField
          label="Episode Number"
          variant="outlined"
          value={epno}
          onChange={(e) => setEpno(e.target.value)}
          sx={{ mr: 2, width: "300px" }}
        />
        <Button variant="contained" sx={{color:"white", backgroundColor:"#191970"}} 
        onClick={handleSearch}> SEARCH </Button>
      </div>
<TableContainer sx={{mt:2, overflowX: "auto"}} component={Paper}>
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
  {results.map((r) => (
<TableRow key={r.id}>
<TableCell>{r.id}</TableCell>
<TableCell>{r.epno}</TableCell>
<TableCell>{r.url}</TableCell>
<TableCell align="center">
<Button size="small" variant="contained" sx={{color:"white", backgroundColor:"#191970"}}
onClick={()=>navigate(`/play/${r.id}`)}>Play</Button>
</TableCell>
<TableCell align="center">
<Button size="small" variant="outlined" sx={{color:"#191970", borderColor:"#191970"}}
onClick={()=>navigate(`/dashboard/updateEpisode/${r.id}`)}>Update</Button>
<Button size="small" color="error" sx={{ ml: 1 }}
onClick={()=>deleteEpisode(r.id)}>Delete</Button>
</TableCell>
</TableRow>
))}
</TableBody>
</Table>
</TableContainer>
    </>
)

}
export default SearchEpisode;