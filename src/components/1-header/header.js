import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Stack from "@mui/material/Stack";
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import IconButton from '@mui/material/IconButton';
import { LightMode } from "@mui/icons-material";
import { useMediaQuery } from "@mui/material";
import { useState } from "react";
import Divider from '@mui/material/Divider';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuOutlinedIcon from '@mui/icons-material/MenuOutlined';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import { v4 as uuidv4 } from 'uuid';




export default function Header({ mode, toggleTheme }){
    const data=[
        {id:uuidv4(),title:'About',link:'#about'},
        {id:uuidv4(),title:'Articles',link:'#articles'},
        {id:uuidv4(),title:'Projectas',link:'#projectas'},
        {id:uuidv4(),title:'Speaking',link:'#speaking'},
        {id:uuidv4(),title:'Contact',link:'#contact'},
    ]
    const isMobile = useMediaQuery("(max-width:900px)");
    const isDesktop = useMediaQuery("(min-width:900px)");
    // drawer 
    const [state, setState] = useState({
            top: false,
        });

        const toggleDrawer = (anchor, open) => (event) => {
            if (
            event &&
            event.type === 'keydown' &&
            (event.key === 'Tab' || event.key === 'Shift')
            ) {
            return;
            }

            setState({ ...state, [anchor]: open });
        };

        const list = (anchor) => (
            <Box
            sx={{ width: '400px',position:'relative'}}
            role="presentation"
            onClick={toggleDrawer(anchor, false)}
            onKeyDown={toggleDrawer(anchor, false)}
            >
                <IconButton sx={{position:'absolute',right:8,top:'8px',transition:'0.3s',"&:hover":{transform:'rotate(160deg)',color:'#ab221d'}}}>
                    <CloseOutlinedIcon />
                </IconButton>
            <List sx={{marginTop:'35px'}}>
                
                {data.map((item, index) => (
                <div  key={item.id}>
                    <ListItem disablePadding >
                        <ListItemButton >
                            <ListItemText sx={{"&:hover":{color:'#359ff4'},transition:'0.3s'}}  primary={item.title} />
                        </ListItemButton>
                    </ListItem>
                        {index < 4 && <Divider /> }
                        
                </div>
                ))}
            </List>
            </Box>
        );
        // ===== drawer =====
    return(
        <>
    {  isDesktop &&   <Box style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:'30px'}} gap={6} >
            <Box/>
            <Paper style={{borderRadius:'50px'}}  elevation={3}>
                <Stack direction={'row'} spacing={2} justifyContent="center" alignItems="center" padding={1}>
                    {data.map((item)=>{
                        return(
                            <Button key={item.id} variant="About" sx={{"&:hover":{color:'#359ff4'},transition:'0.3s'}}>{item.title}</Button>
                        )
                    })}
                </Stack>
            </Paper>
            <Paper style={{borderRadius:'50px',border:mode==="light"?'1px solid #F9D4A8':null}}>
                <IconButton p={2} onClick={toggleTheme} sx={{"&:hover":{border:'1px solid #F9D4A8'},transition:'0.3s'}} >
                    {mode === "light" ?  <LightMode style={{color:'#F9D4A8'}} />: <DarkModeOutlinedIcon fontSize="22px"/>}
                </IconButton>
            </Paper>
            </Box>}



            {isMobile && (

                <div style={{marginTop:'20px',display:'flex',justifyContent:'space-between',alignItems:'center',flexDirection:'row-reverse'}}>
                    <Paper style={{borderRadius:'50px',border:mode==="light"?'1px solid #F9D4A8':null}}>
                        <IconButton p={2} onClick={toggleTheme} sx={{"&:hover":{border:'1px solid #F9D4A8'},transition:'0.3s'}} >
                            {mode === "light" ?  <LightMode style={{color:'#F9D4A8'}} />: <DarkModeOutlinedIcon fontSize="22px"/>}
                        </IconButton>
                    </Paper>
            {['tos'].map((anchor) => (
                <div key={anchor} sx={{border:'1px solid red'}}  >
                <Button onClick={toggleDrawer(anchor, true)}><MenuOutlinedIcon/></Button>
                <SwipeableDrawer
                sx={{".MuiPaper-root":{height:'300px',borderRadius:'15px',marginTop:'30px'},display:'flex',justifyContent:'center',alignItems:'center',}}
                    anchor={anchor}
                    open={state[anchor]}
                    onClose={toggleDrawer(anchor, false)}
                    onOpen={toggleDrawer(anchor, true)}
                >
                    {list(anchor)}
                        <Divider />

                </SwipeableDrawer>
                </div>
            ))}
                </div>
            )}
        </>
    )
}