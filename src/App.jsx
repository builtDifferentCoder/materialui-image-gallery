import React from 'react';
import Navbar from "./components/navbar.jsx";
import Search from "./components/search.jsx";
import ImageResults from "./components/image-results.jsx";


const App = () => {
    return (
        <div>
            <Navbar/>
            <Search/>
        </div>

    );
};

export default App;