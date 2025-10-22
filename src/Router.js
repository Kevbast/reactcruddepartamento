import React, { Component } from 'react'
import { BrowserRouter, Route, Routes, useParams } from 'react-router-dom'
import HomeDepartamentos from './components/HomeDepartamentos'
import MenuDepartamentos from './components/MenuDepartamentos'
import CreateDepartamento from './components/CreateDepartamento'
import UpdateDepartamento from './components/UpdateDepartamento'

export default class Router extends Component {
  render() {
    function UpdateElement() {
        let {id,nombre,localidad}=useParams();
        return <UpdateDepartamento id={id} nombre={nombre} localidad={localidad}/>
    }
    return (
      <BrowserRouter>
      <MenuDepartamentos/>
        <Routes>
            <Route path="/" element={<HomeDepartamentos/>}/>
            <Route path="/insertdept" element={<CreateDepartamento/>}/>
            <Route path="/updatedept/:id/:nombre/:localidad" element={<UpdateElement/>}/>
        </Routes>
      </BrowserRouter>
    )
  }
}
