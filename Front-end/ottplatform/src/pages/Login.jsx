import { useState } from "react";
import { TextField, Button, Card, Typography,Box } from "@mui/material";
import api from "../api/apiConfiguration";
import { useNavigate } from "react-router-dom";

function Login()
{
const [form, setForm] = useState({
    username: "",
    password: "",
  });
const navigate = useNavigate()
const Signin = async () => {
    try {
      const res =await api.post("/user/login", form);
      const role = res.data.role;
      alert("Login Successful!");
      if(role==="admin"){
        navigate("/dashboard");
      }else{
        navigate("/user/get");
      }
    } catch (err) {
      alert("User not found!");
    }
  };

return (
  <Box sx={{backgroundColor:"#121212",minHeight: "100vh"}}>
<Card sx={{ p: 4, width: 380, m: "auto", mt: 8 }}>
    <Typography variant="h5" align="center" gutterBottom>
        Login
      </Typography>
      
    <TextField
        label="Username"
        fullWidth
        margin="normal"
        onChange={(e) =>
          setForm({ ...form, username: e.target.value })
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
    <Button
        variant="contained"
        fullWidth
        sx={{ mt: 2, color:"white",backgroundColor:"#530475"}}
       onClick={Signin}>
        Login
      </Button>
    </Card>
    </Box>
    )
}

export default Login;