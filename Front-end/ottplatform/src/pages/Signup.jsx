import { useState } from "react";
import { TextField, Button, Card, Typography, Box } from "@mui/material";
import api from "../api/apiConfiguration";

function Signup()
{
const [form, setForm] = useState({
    name:"",
    password: "",
    username: "",
    email: "",
    role: ""
  });

const Register = async () => {
    try {
      await api.post("/user/register", form);
      alert("Registered!");
    } catch (err) {
      alert("Issue try again!");
    }
  };

return (
  <Box sx={{backgroundColor:"#121212",minHeight: "100vh"}}>
<Card sx={{ p: 4, width: 380, m: "auto", mt: 8 }}>
    <Typography variant="h5" align="center" gutterBottom>
        Register
      </Typography>
    <TextField
        label="Name"
        fullWidth
        margin="normal"
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />
    <TextField
        label="Password"
        type="password"
        fullWidth
        margin="normal"
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />
    <TextField
        label="Username"
        fullWidth
        margin="normal"
        onChange={(e) =>
          setForm({ ...form, username: e.target.value })
        }
      />
    <TextField
        label="Email"
        type="email"
        fullWidth
        margin="normal"
        value={form.email}
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />
    <TextField
        label="Role"
        fullWidth
        margin="normal"
        onChange={(e) =>
          setForm({ ...form, role: e.target.value })
        }
      />
    <Button
        variant="contained"
        fullWidth
        sx={{ mt: 2 , color:"white",backgroundColor:"#530475"}}
       onClick={Register}>
        Register
      </Button>
    </Card>
    </Box>
    )
}

export default Signup;