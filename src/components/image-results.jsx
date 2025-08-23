import React, {useState} from 'react';
import {
    Button,
    Dialog, DialogActions,
    Grid,
    IconButton,
    Typography
} from "@mui/material";
import {BiZoomIn} from "react-icons/bi";

const ImageResults = ({images}) => {
    const [open, setOpen] =useState(false);
    const [currentImage, setCurrentImage] =useState(null);
    const handleOpen=(img)=>{
        setOpen(true);
        setCurrentImage(img)
    }
    const handleClose=()=>{
        setOpen(false);
    }
    let ImageList
    if (images) {
        ImageList = () => {
            return (
                <Grid container spacing={2}>
                    {images.map((image, index) => (
                        <Grid item size={4} key={index}>
                            <img src={image.webformatURL} alt={image.user}
                                 width="100%" height="350px"/>
                            <Typography variant="subtitle2"
                                        color="textSecondary">
                                by <strong>{image.user}</strong>
                            </Typography>
                            <IconButton onClick={() => handleOpen(image.largeImageURL)}>
                                <BiZoomIn/>
                            </IconButton>
                        </Grid>
                    ))}
                </Grid>
            )
        }
    } else {
        ImageList = null
    }
    return (
        <div>
            <ImageList/>
            <Dialog open={open} onClose={handleClose} modal={false}>
                <img src={currentImage?currentImage:""} alt={"currentImg"}/>
                <DialogActions>
                    <Button onClick={handleClose} color="secondary">Close</Button>
                </DialogActions>
            </Dialog>
        </div>
    );
};

export default ImageResults;