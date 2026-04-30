import { Container,Card, TextField, Grid, CardMedia, CardContent, Typography, Button } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/apiConfiguration";

function SearchCatalogue()
{
const [name,setName] = useState([])
const [results,setResults] = useState([])
const handleSearch = ()=>{
    api.get(`/catalogue/search?name=${name}`).then(res => {
        if (!res.data || res.data.length === 0) {
        alert("Show not found!");
        setResults([]);}
        else {
        setResults(res.data);}
    });
};
const navigate = useNavigate()
return (
    <>
    <Container>
        <Card sx={{height:"100%" ,backgroundColor: "#121212", color: "white"}} style={{margintop : "600px"}}>
            <div style={{ marginTop: "100px", textAlign: "center", marginLeft: "100px", marginRight: "100px" }}>
                <TextField
                label="Search Show"
                variant="outlined"
                value={name}
                onChange={(e)=>setName(e.target.value)}
                sx={{ mr: 6, width: "600px", input: { color: "white" },"& .MuiInputLabel-root": {color: "white"},
                "& .MuiInputLabel-root.Mui-focused": { color: "white"},
                "& .MuiOutlinedInput-root": { "& fieldset": {borderColor: "white"}}}}
                />
                <Button variant="contained" sx={{color:"white",backgroundColor:"#530475"}}
                 onClick={handleSearch}>SEARCH </Button>
            </div>
        </Card>
    </Container>
    <Container>
        <Grid container spacing={16} marginTop={6}>
            {results.map((r)=> (
                <Grid item xs={12} sm={6} md={4} key={r.id}>
                    <Card sx={{ height: "100%" }} style={{margintop : "600px"}}>
                        <CardMedia
                            component="img"
                            height="180"
                            image={`http://localhost:8080${r.thumbnail}`}
                            alt={r.name}
                            sx={{ objectFit: "cover" }}
                        />
                        <CardContent>
                             <Typography variant="h6">
                                {r.name}
                             </Typography>
                             <Typography
                             variant="body2"
                             color="text.secondary"
                             sx={{mt:1}}>
                                Status : {r.status}
                             </Typography>
                             <Button
                             variant="contained"
                             fullWidth
                             onClick={()=>navigate(`/user/get/${r.id}`)}
                             sx={{ mt: 2,color:"white",backgroundColor:"#530475"}}>
                                View
                             </Button>
                        </CardContent>
                    </Card>
                </Grid>
            ))}
        </Grid>
    </Container>
    </>
)
}
export default SearchCatalogue;