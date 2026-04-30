import { Box,Paper,Table, TableCell, TableContainer, TableRow, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/apiConfiguration"

function WatchList()
{
    const [shows,setShows] =useState([]);
    useEffect(() => {
        api.get("/watch/list").then(res=>setShows((res.data)));
    },[]);
    const navigate = useNavigate();
    return (
        <Box>
            <Typography variant="h6" sx={{mt:2}}>
                Continue Watching!
            </Typography>
            <TableContainer sx={{mt:2,mr:2,color:"white",backgroundColor:"#530475"}} component={Paper}>
                <Table size="small">
                    {shows.map((s) =>(
                        <TableRow key={s.id}
                        onClick={()=>navigate(`/user/get/${s.id}`)}>
                            <TableCell>{s.name}</TableCell>
                        </TableRow>
                    ))}
                </Table>
            </TableContainer>
        </Box>
    )
}
export default WatchList;