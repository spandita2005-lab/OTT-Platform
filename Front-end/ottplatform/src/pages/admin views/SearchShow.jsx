import {
Table, TableBody, TableCell, TableContainer,
TableHead, TableRow, Paper, Button, TextField
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/apiConfiguration";

function SearchShow()
{
    const [name,setName] = useState("");
    const [results, setResults] = useState([]);

    const handleSearch = ()=> { 
         api.get(`/catalogue/search?name=${name}`).then(res => {
        if (!res.data || res.data.length === 0) {
        alert("Show not found!");
        setResults([]);}
        else {
        setResults(res.data);}
         })

    };
    const navigate =useNavigate();
    const removeShow = async(id)=>{
      try{
        api.delete(`catalogue/remove/${id}`).then(res => setResults((res.data)));
        alert("Show removed!");
      }catch(err){
        alert("Admin access only!");
      }
    };

    return(
        <>

<div style={{ marginTop: "100px", textAlign: "center" }}>
        <TextField
          label="Search Show"
          variant="outlined"
          value={name}
          onChange={(e) => setName(e.target.value)}
          sx={{ mr: 2, width: "300px" }}
        />
        <Button variant="contained" sx={{color:"white", backgroundColor:"#191970"}}
         onClick={handleSearch}>SEARCH </Button>
      </div>
<TableContainer sx={{mt:2, overflowX: "auto"}} component={Paper}>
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
  {results.map((r) => (
<TableRow key={r.id}>
<TableCell>{r.id}</TableCell>
<TableCell>{r.name}</TableCell>
<TableCell>{r.description}</TableCell>
<TableCell>{r.genre}</TableCell>
<TableCell>{r.country}</TableCell>
<TableCell>{r.language}</TableCell>
<TableCell>{r.status}</TableCell>
<TableCell>{r.year}</TableCell>
<TableCell>{r.type}</TableCell>
<TableCell>
<span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>{r.episodeCount}</span>
<Button size="small" variant="outlined" sx={{color:"#191970", borderColor:"#191970"}}
onClick={()=>navigate(`/dashboard/show/${r.id}`)}> Episodes </Button>
</TableCell>
<TableCell align="center">
<Button size="small" variant="outlined" sx={{color:"#191970", borderColor:"#191970"}}
onClick={()=>navigate(`/dashboard/update/${r.id}`)}>Update</Button>
<Button size="small" variant="outlined" sx={{color:"#191970", borderColor:"#191970"}}
onClick={()=>navigate(`/dashboard/upload/${r.id}`)}>Add Episode</Button>
<Button size="small" color="error" sx={{ ml: 1 }}
onClick={()=>removeShow(r.id)}>Delete</Button>
</TableCell>
</TableRow>
))}
</TableBody>
</Table>
</TableContainer>
</>
 )
}
export default SearchShow;