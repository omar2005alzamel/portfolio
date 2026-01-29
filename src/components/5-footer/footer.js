import { Box } from "@mui/material";
import Button from '@mui/material/Button';






export default function Footer(){
    const list=[
        {id:1, text:'about'},
        {id:2, text:'projects'},
        {id:3, text:'speaking'},
        {id:4, text:'uses'}
    ]
    return (
        <Box sx={{display:'flex',justifyContent:'space-around',alignItems:'center',padding:'1rem 0',marginTop:'2rem',flexWrap:'wrap',gap:'1rem'}}>
            <Box sx={{display:'flex',gap:'1rem'}}>
                {
                    list.map((item)=>{
                        return(
                                <Button key={item.id}  variant="text">{item.text}</Button>      
                        )
                    })
                }
            </Box>
            <Box>© 2025 spencer sharp All rights reserved</Box>
        </Box>
    )
};