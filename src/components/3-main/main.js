import { Box } from "@mui/material"
import ToggleButton, { toggleButtonClasses } from '@mui/material/ToggleButton';
import ToggleButtonGroup, {
    toggleButtonGroupClasses,
} from '@mui/material/ToggleButtonGroup';
import { styled } from '@mui/material/styles';
import { useState } from "react";
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { v4 as uuidv4 } from 'uuid';
import LinkIcon from '@mui/icons-material/Link';
import GitHubIcon from '@mui/icons-material/GitHub';
import IconButton from '@mui/material/IconButton';
import ArrowRightAltOutlinedIcon from '@mui/icons-material/ArrowRightAltOutlined';


const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
    gap: '10px',
    [`& .${toggleButtonGroupClasses.firstButton}, & .${toggleButtonGroupClasses.middleButton}`]:
    {
        borderBottomRightRadius: (theme.vars || theme).shape.borderRadius,
        borderBottomLeftRadius: (theme.vars || theme).shape.borderRadius,
        },
    [`& .${toggleButtonGroupClasses.lastButton}, & .${toggleButtonGroupClasses.middleButton}`]:
        {
        borderTopRightRadius: (theme.vars || theme).shape.borderRadius,
        borderTopLeftRadius: (theme.vars || theme).shape.borderRadius,
        borderTop: `1px solid ${(theme.vars || theme).palette.divider}`,
        },
    [`& .${toggleButtonGroupClasses.lastButton}.${toggleButtonClasses.disabled}, & .${toggleButtonGroupClasses.middleButton}.${toggleButtonClasses.disabled}`]:
        {
        borderTop: `1px solid ${(theme.vars || theme).palette.action.disabledBackground}`,
        },
        



    "& .MuiToggleButton-root": {
    border: "1px solid #ccc",
    transition: "0.3s",
    },

    // hover
    "& .MuiToggleButton-root:hover": {
        border: "1px solid #51B4FE",
    },

    // selected
    "& .MuiToggleButton-root.Mui-selected": {
        border: "2px solid #51B4FE",
        backgroundColor: "rgba(81,180,254,0.1)",
    },

    // selected + hover
    "& .MuiToggleButton-root.Mui-selected:hover": {
        backgroundColor: "rgba(81,180,254,0.2)",
    }
}));
export default function Main(){
    const [alignment, setAlignment] =useState('left');

    const handleAlignment = (event, newAlignment) => {
        setAlignment(newAlignment);
        console.log(newAlignment);
    };
    const button=[
        {id:uuidv4(),title:'All Project'},
        {id:uuidv4(),title:'HTML & CSS'},
        {id:uuidv4(),title:'JavaScript'},
        {id:uuidv4(),title:'React & MUI'},
    ];
    let myProjects=[
        {id:uuidv4(),title:'react project',category:'react',image:'omar.jpeg',link:'https://example.com',github:'https://github.com'},
        {id:uuidv4(),title:'css project',category:'css',image:'omar.jpeg',link:'https://example.com',github:'https://github.com'},
        {id:uuidv4(),title:'javaScript project',category:'java',image:'omar.jpeg',link:'https://example.com',github:'https://github.com'},
    ]

    let filteredProjectsReact = myProjects.filter(project => project.category === 'react');
    let filteredProjectsCss = myProjects.filter(project => project.category === 'css');
    let filteredProjectsJavaScript = myProjects.filter(project => project.category === 'java');
    if(alignment==='React & MUI'){
        myProjects=filteredProjectsReact;
    }else if(alignment==='HTML & CSS'){
        myProjects=filteredProjectsCss;
    }else if(alignment==='JavaScript'){
        myProjects=filteredProjectsJavaScript;
    }
    else{
        myProjects=myProjects;
    }
    return(
        <Box sx={{marginTop:'4rem',marginBottom:'2rem',justifyContent:{xs:'center'},display:'flex',gap:'3rem',flexWrap:{xs:'wrap',sm:'nowrap'}}}>
            <Box sx={{width:'200px'}}>
                <StyledToggleButtonGroup
                    value={alignment}
                    exclusive
                    onChange={handleAlignment}
                    aria-label="text alignment"
                    orientation="vertical"
                    >
                    {button.map((item)=>{
                        return(
                            <ToggleButton key={item.id} value={item.title} sx={{padding:'10px 25px',justifyContent:'space-between'}}>
                                {item.title}
                            </ToggleButton>
                        )
                    })}
                </StyledToggleButtonGroup>
            </Box>


            <Box  sx={{flexGrow:1,display:'flex',justifyContent:{xs:'center',md:'space-between'},alignItems:'center',flexWrap:'wrap',gap:2}}>
                {myProjects.map((item)=>{
                    return(
                    <Card key={item.id} sx={{ maxWidth: 250,"&:hover":{border:'1px solid #51B4FE',transform:'rotate(1deg)'},transition:'0.5s' }}>
                        <CardMedia
                            sx={{ height: 140 }}
                            image="omar.jpeg"
                            title="green iguana"
                        />
                        <CardContent>
                            <Typography gutterBottom variant="h5" component="div">
                            {item.title}
                            </Typography>
                            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, pulvinar facilisis justo mollis, auctor consequat urna.
                            </Typography>
                        </CardContent>

                        <CardActions sx={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                            <Box>
                                <IconButton>
                                    <LinkIcon />
                                </IconButton>

                                <IconButton>
                                    <GitHubIcon />
                                </IconButton>
                            </Box>
                            <Box>
                                <Button variant="text" endIcon={<ArrowRightAltOutlinedIcon />}>
                                    more
                                </Button>
                            </Box>
                        </CardActions>
                </Card>
                    )
                })}
            </Box>
        </Box>
    )
}