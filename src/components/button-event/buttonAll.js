import React, { useCallback } from "react";

// MUI
import useScrollTrigger from "@mui/material/useScrollTrigger";
import Zoom from "@mui/material/Zoom";
import Box from "@mui/material/Box";
import Fab from "@mui/material/Fab";

// Icons
import KeyboardArrowUp from "@mui/icons-material/KeyboardArrowUp";




export default function ButtonAll(){

    const trigger = useScrollTrigger({
    // Number of pixels needed to scroll to toggle `trigger` to `true`.
    threshold: 100,
    })

    const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
    }, [])


    return(
        <Zoom in={trigger}>
            <Box
                role="presentation"
                // Place the button in the bottom right corner.
                sx={{
                position: "fixed",
                bottom: 32,
                right: 32,
                zIndex: 1,
                }}
            >
                <Fab
                onClick={scrollToTop}
                color="primary"
                size="small"
                aria-label="Scroll back to top"
                >
                <KeyboardArrowUp fontSize="medium" />
                </Fab>
            </Box>
    </Zoom>
    )
}