import React from "react";
// import "./app.css";
import CrudApp from "./CrudApp";
import CrudFinalProject from "./CrudFinalProject";
import Getdata from "./Getdata";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./Header";
import PageNotFound from "./PageNotFound";
import CrudAPI from "./CrudAppWithAPI/CrudAPI";

const App = () => {
  return (
    
      <BrowserRouter>
      
      <Header/>
        <Routes>
          <Route path="crudOne" element={<CrudFinalProject />} />
          <Route path="crudTwo" element={<Getdata />} />
          <Route path="crud-with-api" element={<CrudAPI />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
  );
};

export default App;
