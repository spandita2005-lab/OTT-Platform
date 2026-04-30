import './App.css'
import { Routes, Route } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { Button,Box } from "@mui/material";
import NavBar from './components/NavBar'
import Signup from './pages/Signup'
import Login from './pages/Login'
import AdminDashboard from './pages/AdminDashboard'
import ViewShow from './pages/admin views/ViewShow'
import ViewEpisode from './pages/admin views/ViewEpisode'
import SearchShow from './pages/admin views/SearchShow'
import SearchEpisode from './pages/admin views/SearchEpisode'
import UploadShow from './pages/admin views/UploadShow'
import UploadEpisode from './pages/admin views/UploadEpisode'
import UpdateShow from './pages/admin views/UpdateShow'
import UpdateEpisode from './pages/admin views/UpdateEpisode'
import ViewCatalogue from './pages/user views/ViewCatalogue'
import ViewShowAndEpisodes from './pages/user views/ViewShowAndEpisodes'
import SearchCatalogue from './pages/user views/SearchCatalogue'
import Layout from './pages/Layout'
import Carousel from './components/Carousel'
import WatchList from './pages/user views/WatchList'
import Stream from './pages/Stream'

function App() {
  const navigate =useNavigate();

  return (
    <>  
    
    <Routes>
      <Route path="/"
      element={
        <>
        <NavBar/>
        <Box sx={{backgroundColor: "#121212",minHeight: "100vh"}}> 
        <div>
           <Carousel/>
        </div>
        <div style={{ display : 'flex' , padding:10, textAlign: "center", gap : "80px"}}></div>
         <h1 style={{color:"white"}}>GET WATCHING!</h1> 
        <div style={{ display : 'flex' , textAlign: "center", marginLeft: "500px",padding: 10,gap : "100px"}}>
        <Button variant="contained" sx={{color:"white",backgroundColor:"#530475"}}
         onClick={() => navigate ("/register")}>Sign Up</Button>
         <Button variant="contained" sx={{color:"white",backgroundColor:"#530475"}}
         onClick={() => navigate ("/login")}>Login</Button>
        </div>
        </Box>
        </>
      }/>
      <Route path="/register" element={<Signup/>}/>
      <Route path="/login" element={<Login/>}/>

      <Route path="/dashboard" element={<AdminDashboard/>}>

      <Route path= "upload" element={<UploadShow/>}/>
      <Route path="update/:id" element={<UpdateShow/>}/>
      <Route path="view" element={<ViewShow/>}/>
      <Route path="search" element={<SearchShow/>}/>
      <Route path="upload/:catalogueId" element={<UploadEpisode/>}/>
      <Route path="updateEpisode/:id" element={<UpdateEpisode/>}/>
      <Route path="show/:catalogueId" element={<ViewEpisode/>}/>
      <Route path="search/:catalogueId" element={<SearchEpisode/>}/>
      </Route>

      <Route path="/user" element={<Layout/>}>

      <Route path="get" element={<ViewCatalogue/>}/>
      <Route path="get/:id" element={<ViewShowAndEpisodes/>}/>
      <Route path="find" element={<SearchCatalogue/>}/>
      <Route path="list" element={<WatchList/>}/>
      </Route>

      <Route path="/play/:id" element={<Stream/>}/>
 
    </Routes> 
    </>
  )
}
export default App
