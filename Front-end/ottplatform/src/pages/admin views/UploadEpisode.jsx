import { useState } from "react";
import { useParams } from "react-router-dom";
import { TextField, Button, Card, Typography,Box } from "@mui/material";
import api from "../../api/apiConfiguration";
function UploadEpisode()
{
    const [form, setForm] = useState({
    id:"",
    epno:0,
    url:"",
  });

  const {catalogueId} =useParams();

  const addEpisode = async () => {
    try {
      await api.post(`/episode/upload/${catalogueId}`, form);
      alert("Episode Uploaded!");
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
        Upload Episode
      </Typography>
        
        <TextField
        label="Id"
        fullWidth
        margin="normal"
        onChange={(e) =>
          setForm({ ...form, id: e.target.value })
        }
      />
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
      onClick={addEpisode} >
        Save
      </Button>
    </Card>
    </Box>
    )
}
export default UploadEpisode;