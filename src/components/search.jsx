import React, {useState} from 'react';
import {
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    TextField
} from "@mui/material";
import axios from "axios";
import ImageResults from "./image-results.jsx";

const Search = () => {
    const apiKey = import.meta.env.VITE_PIXABAY_API;
    const [text, setText] = useState('');
    const [amount, setAmount] = useState(0);
    const [images, setImages] = useState([]);
    const handleChange = (e) => {
        let val = e.target.value;
        if (val === "") {
            setImages([])
            setText("")
        } else {
            setText(e.target.value);
            axios.get(`https://pixabay.com/api/?key=${apiKey}&q=${text}&image_type=photo&per_page=${amount}&safesearch=true`).then(res => setImages(res.data.hits)).catch(err => console.log(err));
        }
    }
    console.log(images);
    return (
        <div>
            <TextField value={text} onChange={(e) => handleChange(e)}
                       id="outlined-basic" label="Search..." variant="outlined"
                       fullWidth={true} sx={{marginTop: 1}}/>
            <FormControl sx={{m: 1, width: '100px'}}>
                <InputLabel>Amount</InputLabel>
                <Select
                    variant="outlined"
                    value={amount}
                    label="Amount"
                    onChange={(e) => setAmount(e.target.value)}
                >
                    <MenuItem value={5}>5</MenuItem>
                    <MenuItem value={10}>10</MenuItem>
                    <MenuItem value={15}>15</MenuItem>
                    <MenuItem value={20}>20</MenuItem>
                </Select>
            </FormControl>
            {
                images.length > 0 ? <ImageResults images={images}/> : null
            }
        </div>
    );
};

export default Search;