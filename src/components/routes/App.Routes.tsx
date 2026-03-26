import {Route, Routes } from "react-router-dom";

import Grupo2 from "../grupo2/index";
import Grupo1 from "../../App";


function AppRoutes() {
 
    
    return (
        
           
        <Routes>
            <Route path="/" element={<Grupo1/>} />
            <Route path="/grupo2" element={<Grupo2 />} />
        </Routes>
       
    );
}

export default AppRoutes;