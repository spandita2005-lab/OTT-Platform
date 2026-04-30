import { useState } from "react";
import { useParams } from "react-router-dom";
import { TextField, Button, Card, Typography, Box } from "@mui/material";
import api from "../../api/apiConfiguration";
function UpdateShow()
{
    const [form, setForm] = useState({
    thumbnail:"",
    description:"",
    genre:"",
    country:"",
    language:"",
    status:""
  });

  const {id} =useParams();

  const updateShow = async () => {
    try {
      await api.put(`/catalogue/update/${id}`, form);
      alert("Show Updated!");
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
        <Card sx={{p:4,width: 380 }}>
      <Typography variant="h5" align="center" gutterBottom>
        Update Show
      </Typography>
      <TextField
        label="Thumbnail"
        fullWidth
        margin="normal"
        onChange={(e) =>
          setForm({ ...form, thumbnail: e.target.value })
        }
      />
      <TextField
        label="Description"
        fullWidth
        margin="normal"
        onChange={(e) =>
          setForm({ ...form, description: e.target.value })
        }
      />
      <TextField
        label="Genre"
        fullWidth
        margin="normal"
        onChange={(e) =>
          setForm({ ...form, genre: e.target.value })
        }
      />
      <TextField
        label="Country"
        fullWidth
        margin="normal"
        onChange={(e) =>
          setForm({ ...form, country: e.target.value })
        }
      />
      <TextField
        label="Language"
        fullWidth
        margin="normal"
        onChange={(e) =>
          setForm({ ...form, language: e.target.value })
        }
      />
      <TextField
        label="Status"
        fullWidth
        margin="normal"
        onChange={(e) =>
          setForm({ ...form, status: e.target.value })
        }
      />

        <Button
        variant="contained"
        fullWidth
        sx={{ mt: 2 , color:"white", backgroundColor:"#191970"}}
      onClick={updateShow}>
        Update
      </Button>
    </Card>
    </Box>
    )
}
export default UpdateShow;