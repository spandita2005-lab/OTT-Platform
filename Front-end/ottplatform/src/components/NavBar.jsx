import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box'
import { Link } from 'react-router-dom';
import Typography from '@mui/material/Typography';

function NavBar() {
  return (
      <AppBar position="static" sx={{backgroundColor:"#530475"}}>
        <Toolbar sx={{position:"relative"}}>

          <Box>
            <Button color="inherit" component={Link} to="user/get">All Shows</Button>
          </Box>

           <Typography color="inherit" variant='h6' sx={{position:"absolute",left:"43%"}}>
            AtOnce-TV
            </Typography>

           <Box sx={{ml:"auto"}}>
            <Button color="inherit" component={Link} to="user/find">Search</Button>
           </Box>
          
        </Toolbar>
      </AppBar>
  )
}
export default NavBar;