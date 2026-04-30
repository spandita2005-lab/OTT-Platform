import { useState } from "react";
import { useParams } from "react-router-dom";
import { TextField, Button, Card, Typography,Box } from "@mui/material";
import api from "../../api/apiConfiguration";
function UpdateEpisode()
{
    const [form, setForm] = useState({
    epno:0,
    url:""
  });

  const {id} =useParams();

  const updateEpisode = async () => {
    try {
      await api.put(`/episode/update/${id}`, form);
      alert("Episode Updated!");
    } catch (err) {
      alert("Admin access only");
    }
  };

    return(
      <Box
    sx={{
      display: "flex",
      justifyContent: "center", 
      mt: 8
    }}
  >
        <Card sx={{ p: 4, width: 380}}>
      <Typography variant="h5" align="center" gutterBottom>
        Update Episode
      </Typography>
      <TextField
        label="Episode Number"
        fullWidth
        margin="normal"
        onChange={(e) =>
          setForm({ ...form, epno: e.target.value })
        }
      />
      <TextField
        label="Video Url"
        fullWidth
        margin="normal"
        onChange={(e) =>
          setForm({ ...form, url: e.target.value })
        }
      />
      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 2 , color:"white", backgroundColor:"#191970"}}
      onClick={updateEpisode}>
        Update
      </Button>
    </Card>
    </Box>
    )
}
export default UpdateEpisode;