import React from 'react';
import {AppBar, IconButton, Toolbar, Typography} from "@mui/material";
import { IoMdMenu } from "react-icons/io";

const Navbar = () => {
    return <AppBar position="static">
        <Toolbar variant="dense">
            <IconButton edge="start" color="inherit" aria-label="menu"
                        sx={{mr: 2}}>
                <IoMdMenu/>
            </IconButton>
            <Typography variant="h6" color="inherit" component="div">
                Photos
            </Typography>
        </Toolbar>
    </AppBar>
};

export default Navbar;