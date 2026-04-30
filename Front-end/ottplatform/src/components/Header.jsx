import { Typography } from '@mui/material';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
function Header()
{
    return(
        <AppBar position='static' sx={{backgroundColor: "#191970"}}>
            <Toolbar>
                <Typography variant='h6' component="div" sx={{flexGrow :1,fontStyle :'italic',textAlign :"right"}} >
                    Admin Dashboard
                </Typography>
            </Toolbar>
        </AppBar>
    )
}
export default Header;