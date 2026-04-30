import { Outlet, useLocation } from "react-router-dom";
import { Box } from "@mui/material";
import SideBar from "../components/SideBar";
import Header from "../components/Header";

function AdminDashboard()
{
    const location = useLocation()
    return (
        <>
        <Header/>
        <Box sx={{display:"flex",flexGrow: 1 }}>
            <SideBar/>
            <Box component="main" sx={{ flexGrow: 1,p:2}}>
                {location.pathname === "/dashboard" && (
               <h1 style={{ textAlign: "center"}}>
            Welcome to Dashboard!</h1>
        )}
            
        <Outlet />
             </Box>
        </Box>   
        </>
    )
}
export default AdminDashboard;