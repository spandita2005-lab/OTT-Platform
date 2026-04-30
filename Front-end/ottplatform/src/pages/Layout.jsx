import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";
import Footer from "../components/Footer";

function Layout(){
return(
    <>
    <Box sx={{display:"flex",flexGrow: 1, backgroundColor: "#121212", color: "white" }}>
        <Box component="main" sx={{ flexGrow: 1,p:2}}>
            <Outlet/>
        </Box>
    </Box>
    <Footer/>
    </>
)
}
export default Layout;