import { createTheme } from "@mui/material/styles";

export const getDesignTokens = (mode) => ({
    palette: {
        mode,
    },
});

export const createAppTheme = (mode) =>
    createTheme(getDesignTokens(mode));
