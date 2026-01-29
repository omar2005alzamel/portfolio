import Header from "./components/1-header/header";
import Hero from "./components/2-hero/hero";
import Main from "./components/3-main/main";
import Contact from "./components/4-contact/contact";
import Footer from "./components/5-footer/footer";
import Container from '@mui/material/Container';
import { useState,useEffect ,useMemo} from "react";
import { createAppTheme } from "./theme";
import { ThemeProvider, CssBaseline } from "@mui/material";
import Divider from '@mui/material/Divider';
import ButtonAll from "./components/button-event/buttonAll";
function App() {
    const [mode, setMode] = useState(
    localStorage.getItem("themeMode") || "light"
  );
    useEffect(() => {
    localStorage.setItem("themeMode", mode);
  }, [mode]);
    const theme = useMemo(() => createAppTheme(mode), [mode]);
    const toggleTheme = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };
  return (
    <div className="App ">
        <ThemeProvider theme={theme}>
            <CssBaseline />
          <Container className="border" style={{background:mode==="dark"? 'rgb(24 24 27)':"#fff",border:'1px solid rgba(63,63,70,0.4)'}}>
            <Header mode={mode} toggleTheme={toggleTheme}/>
            
            <Hero/>
              <Divider sx={{width:"calc(100%  + 1.5rem + 1.5rem)",marginLeft:'-1.5rem'}} />
            <Main/>
              <Divider sx={{width:"calc(100%  + 1.5rem + 1.5rem)",marginLeft:'-1.5rem'}} />
            <Contact/>
              <Divider sx={{width:"calc(100%  + 1.5rem + 1.5rem)",marginLeft:'-1.5rem'}} />
            <Footer/>
              <Divider sx={{width:"calc(100%  + 1.5rem + 1.5rem)",marginLeft:'-1.5rem'}} />
          </Container>
          <ButtonAll/>
        </ThemeProvider>
    </div>
  );
}

export default App;
