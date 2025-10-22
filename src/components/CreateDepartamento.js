import React, { Component, createRef } from 'react'
import axios from 'axios'
import Global from '../Global'
import { Navigate } from 'react-router-dom';

export default class CreateDepartamento extends Component {
    
    url=Global.apiDepartamentos;
    cajanumero=React.createRef();
    cajanombre=React.createRef();
    cajalocalidad=React.createRef();

    state={
        status:false
    }

    insertarDept=(event)=>{
        event.preventDefault();
        console.log("Antes del servicio insert...");
        let request="api/Departamentos";

        let numDept=parseInt(this.cajanumero.current.value);

        let departamento={
            numero:numDept,
            nombre:this.cajanombre.current.value,
            localidad:this.cajalocalidad.current.value
        }

        axios.post(this.url+request,departamento).then(response=>{
            this.setState({
                status:true
            })
        })

    }
  render() {
    return (
      <div>
        {
            this.state.status==true &&
            <Navigate to="/"/>
        }
        <h1>Insertar departamentos</h1>
        <form style={{width:"50%",margin:"10px"}}>
        <label>Id:</label>
        <input type="text" ref={this.cajanumero} className='form-control'/>
        <label>Nombre:</label>
        <input type="text" ref={this.cajanombre} className='form-control'/>
        <label>Localidad:</label>
        <input type="text" ref={this.cajalocalidad} className='form-control'/>
        <br/>
        <button onClick={this.insertarDept} className='btn btn-success'>Insertar dept</button>
        </form>

        
      </div>
    )
  }
}
