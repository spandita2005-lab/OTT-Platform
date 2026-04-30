import { useState } from "react";
import { TextField, Button, Card, Typography, Box } from "@mui/material";
import api from "../../api/apiConfiguration";
function UploadShow()
{
    const [form, setForm] = useState({
    id:"",
    name:"",
    thumbnail:"",
    description:"",
    type:"",
    genre:"",
    country:"",
    language:"",
    year:"",
    status:""
  });

  const addShow = async () => {
    try {
      await api.post("/catalogue/upload", form);
      alert("Show Uploaded!");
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
        <Card sx={{ p:4,width: 380 }}>
      <Typography variant="h5" align="center" gutterBottom>
        Upload Show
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
        label="Name"
        fullWidth
        margin="normal"
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />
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
        label="Type"
        fullWidth
        margin="normal"
        onChange={(e) =>
          setForm({ ...form, type: e.target.value })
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
        label="Year"
        fullWidth
        margin="normal"
        onChange={(e) =>
          setForm({ ...form, year: e.target.value })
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
      onClick={addShow}>
        Save
      </Button>
    </Card>
    </Box>
    )
}
export default UploadShow;