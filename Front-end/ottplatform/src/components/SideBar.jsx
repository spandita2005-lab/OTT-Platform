import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import api from "../api/apiConfiguration";

function SideBar()
{
    const navigate =useNavigate();
    const Logout = async () => {
    try {
      await api.get("/user/logout");   
     navigate("/login");      
     alert("Logout Successfully!");    
    } catch (err) {
      alert("Logout failed...");
    }
  };
  const itemStyle = {
     color:"white",
    borderBottom:"1px solid #ffffff"
  };

    return (
        <Drawer variant="permanent" anchor="left" sx={{width:"180px",
             '& .MuiDrawer-paper': { width: "180px" , color:"white", backgroundColor:"#191970" },
             }}>
            <List>
                <ListItemButton component={Link} to="/dashboard/upload" sx={itemStyle}>
                    <ListItemText primary="Upload Shows"/>
                </ListItemButton>
                <ListItemButton component={Link} to="/dashboard/view" sx={itemStyle}>
                    <ListItemText primary="View Shows"/>
                </ListItemButton>
                <ListItemButton component={Link} to="/dashboard/search" sx={itemStyle}>
                    <ListItemText primary="Search Shows"/>
                </ListItemButton>
                <ListItemButton  onClick={Logout} sx={itemStyle}>
                    <ListItemText primary="Logout"/>
                </ListItemButton>
            </List>
        </Drawer>
    )
}
export default SideBar;