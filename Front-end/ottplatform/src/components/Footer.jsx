import { Box, IconButton }from '@mui/material';
import TvIcon from "@mui/icons-material/Tv";
import SearchIcon from "@mui/icons-material/Search";
import ListIcon from "@mui/icons-material/List";
import LogoutIcon from "@mui/icons-material/Logout";
import { useNavigate } from 'react-router-dom';
import api from "../api/apiConfiguration";
function Footer()
{
    const navigate =useNavigate()
    const Logout = async() =>{
        try {
      await api.get("/user/logout");   
     navigate("/login");      
     alert("Logout Successfully!");    
    }catch(err){
        alert("Logout failed...")
    }
    };
    const itemStyle ={
        color : "white"
    };
    return(
        <Box component="footer" 
        sx={{display: "flex", gap:2, p:4, justifyContent:"center", alignItems:"center", width:"100%",  
            backgroundColor: "#121212",color: "white"}}>
            <IconButton size='small' sx={itemStyle} onClick={()=>navigate("/user/get")}>
                <TvIcon fontSize="small"/>
            </IconButton>
            <IconButton size='small' sx={itemStyle} onClick={()=>navigate("/user/find")}>
                <SearchIcon fontSize="small"/>
            </IconButton>
            <IconButton size='small' sx={itemStyle} onClick={()=>navigate("/user/list")}>
                <ListIcon fontSize="small"/>
            </IconButton>
            <IconButton size='small' sx={itemStyle} onClick={Logout}>
                <LogoutIcon fontSize="small"/>
            </IconButton>
        </Box>
    )
}
export default Footer;