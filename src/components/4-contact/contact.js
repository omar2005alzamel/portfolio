import "./contact.css"
import { Box, Typography, useTheme } from "@mui/material"
import MailIcon from '@mui/icons-material/Mail';
import { useForm, ValidationError } from '@formspree/react';



export default function Contact(){
    const theme=useTheme();
    const [state, handleSubmit] = useForm("maqygvzz");
    return (
        <Box>
            <Typography variant="h3" sx={{mb:2,fontWeight:'bold'}}> <MailIcon fontSize="large" sx={{marginRight:'10px'}}/> Contact Us</Typography>
            <Typography variant="body1" sx={{color:'#818183'}}>Contact us for more information and Get notified when i publish something new </Typography>
            <Box sx={{display:'flex',alignItems:'center',flexWrap:'wrap',gap:'2rem',marginTop:'2rem'}}>
                <Box sx={{marginTop:'2rem'}}>
                    <form className="media" onSubmit={handleSubmit}>
                        <div style={{marginTop:'24px',display:'flex'}}>
                            <label style={{color:theme.palette.mode==="dark"?'#818183':"#212121"}} htmlFor="email">Email Address: </label>
                            <input  required name="email" type="email" id="email"  style={{all:'unset',background:theme.palette.mode==="dark"?'rgba(63,63,70,0.15)':'',border:'1px solid rgb(63,63,70)',width:'16rem',padding:'0.5rem 1rem',marginLeft:'1rem',borderRadius:'5px',border:theme.palette.mode==="dark"?'1px solid rgb(45 212 191)':'1px solid #51B4FE'}} className="anamtion"/>
                            <ValidationError 
                                prefix="Email" 
                                field="email"
                                errors={state.errors}
                            />
                        </div>

                        <div style={{marginTop:'24px',display:'flex'}}>
                            <label style={{color:theme.palette.mode==="dark"?'#818183':"#212121"}}  htmlFor="message">Your message: </label>
                            <textarea required name="message" id="message" style={{minHeight:'9rem',resize:'vertical', all:'unset',background:theme.palette.mode==="dark"?'rgba(63,63,70,0.15)':'',border:'1px solid rgb(63,63,70)',width:'16rem',padding:'0.5rem 1rem',marginLeft:'1rem',borderRadius:'5px',border:theme.palette.mode=== "dark"?'1px solid rgb(45 212 191)':'1px solid #51B4FE'}} className="anamtion"/>
                            <ValidationError 
                                prefix="Message" 
                                field="message"
                                errors={state.errors}
                            />
                        </div>
                        <button style={{
                            background:theme.palette.mode==="dark"? 'rgba(36,37,46,1)' :  '#51B4FE',
                            padding:'0.75rem 2rem',
                            textAlign:'center',
                            fontSize:'1.05rem',
                            textTransform:'capitalize',
                            borderRadius:'5px',
                            transition:'0.3s',
                            marginTop:'1.8rem',
                            border:theme.palette.mode=== "dark" ? '1px solid rgb(63 63 70)' : "white",
                            color:theme.palette.mode==="dark"? "white" : "black"
                        }} disabled={state.submitting} type="submit">Submit</button>
                        {
                            state.succeeded && (
                                <h1>Your message has been sent successfully!</h1>
                            )
                        }
                    </form>
                </Box>

                <Box>anation</Box>
            </Box>
        </Box>
    )
}