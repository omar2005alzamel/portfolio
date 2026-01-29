
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import VerifiedIcon from '@mui/icons-material/Verified';
import { Typography } from '@mui/material';
import IconButton from '@mui/material/IconButton';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { v4 as uuidv4 } from 'uuid';


export default function Hero(){
    const icons=[
        {id:uuidv4(),icon:<TwitterIcon/>},
        {id:uuidv4(),icon:<InstagramIcon/>},
        {id:uuidv4(),icon:<GitHubIcon/>},
        {id:uuidv4(),icon:<LinkedInIcon/>},
    ]
    return(
        <Box sx={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:'4rem',marginBottom:'2rem',padding:'0 3rem'}}>
            <Box  sx={{flexGrow:1}}>
                <Box sx={{display:'flex',alignItems:'end',gap:2}}>
                    <Avatar sx={{width:'100px',height:'100px',border:'1px solid darkorange',padding:"1px",boxShadow:'2px 2px 40px rgba(203 , 200 , 200, 0.301) inset'}} src="omar-modified.png" />
                    <VerifiedIcon sx={{color:'#51B4FE'}}/>
                </Box>
                <Typography variant='h1' sx={{fontSize:'2.85rem',lineHeight:"3rem",margin:'24px 0'}}>
                    Software designer, 
                    founder, 
                    and amateur astronaut.
                </Typography>
                <Typography variant='body1' sx={{color:'rgb(161 161 170)' , fontSize:'0.9rem',lineHeight:'1.65rem',marginBottom:'32px'}}>
                    I'm Omar Alzamel, a software designer and entrepreneur based in New York City. I'm the
                    founderand CEO of Planetaria,where we develop technologies that empower regular people to 
                    explore space on ther own terms.
                </Typography>
                <Box>
                    {icons.map((item)=>{
                        return(
                            <IconButton key={item.id} sx={{"&:hover":{transform:"scale(1.1)"},transition:'0.3s'}}>
                                {item.icon}
                            </IconButton>
                        )
                    }) 
                    }
                    
                </Box>
            </Box>



            <Box className="border"> anmatiom</Box>
        </Box>
    )
}