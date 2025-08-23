import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider, createTheme } from "@mui/material/styles"
import {CssBaseline} from "@mui/material";

const theme = createTheme({
    palette: {
        mode: 'light', // or 'dark'
        primary: {
            main: '#1976d2', // custom primary color
        },
        secondary: {
            main: '#9c27b0',
        },
        background: {
            default: '#f5f5f5',
            paper: '#ffffff',
        },
    },
    typography: {
        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
            fontSize: '2rem',
            fontWeight: 600,
        },
        body1: {
            fontSize: '1rem',
        },
    },
    components: {
        // Example of overriding component styles
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: '8px',
                    textTransform: 'none', // no uppercase
                },
            },
            defaultProps: {
                disableRipple: true, // removes ripple globally
            },
        },
    },
});
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
            <CssBaseline/> {/* resets CSS and applies theme background */}
            <App/>
        </ThemeProvider>
  </StrictMode>,
)
