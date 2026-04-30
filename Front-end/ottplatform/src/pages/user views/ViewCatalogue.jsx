import {
  Container,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Grid
} from "@mui/material";
import { useEffect, useState } from "react";
import api from "../../api/apiConfiguration";
import { useNavigate } from "react-router-dom";

function ViewCatalogue()
{
    const [shows,setShows] = useState([])
    useEffect(()=> {
        api.get("/catalogue/view").then(res=>setShows(res.data))
    },[])
    const navigate =useNavigate()
    return (

         <Container sx={{ mt: 8}}>
      <Typography variant="h5" gutterBottom>
        What are you watching today?
      </Typography>
      <Grid container spacing={16} marginTop={6} padding={6}>
        {shows.map((s) => (
          <Grid item xs={12} sm={6} md={4} key={s.id}>
            <Card sx={{ height: "100%" }} style={{margintop : "600px"}}>
              <CardMedia
              component="img"
              height="180"
              image={`http://localhost:8080${s.thumbnail}`}
              alt={s.name}
              sx={{ objectFit: "cover" }}
              />
              <CardContent>
                <Typography variant="h6">
                  {s.name}
                </Typography>
                 <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 1 }}
                >
                  Status: {s.status}
                </Typography>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={()=>navigate(`/user/get/${s.id}`)}
                  sx={{ mt: 2, color:"white",backgroundColor:"#530475"}}>
                  View
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
    )
}
export default ViewCatalogue;
