import React, { Component } from 'react'
import { Navigate } from 'react-router-dom';
import axios from 'axios';
import Global from '../Global';

export default class UpdateDepartamento extends Component {
    //revisar el nombre de las cajas a las que se hace referencia
    cajaNumero=React.createRef();
    cajaNombre=React.createRef();
    cajaLocalidad=React.createRef();
    url=Global.apiDepartamentos;

    state={
        status:false,
    }

    updateDepartamento=(event)=>{
        event.preventDefault();
        let request="api/departamentos"
        let numDept=parseInt(this.cajaNumero.current.value);
        let departamento={
            numero:numDept,
            nombre:this.cajaNombre.current.value,
            localidad:this.cajaLocalidad.current.value
        }
        axios.put(this.url+request,departamento).then(response=>{
            console.log("updated")
            this.setState({
                status:true
            })
        })
    }   
  render() {
    return (
      <div>
        {this.state.status==true && <Navigate to="/"/>}
        <h1>Update departamento</h1>
        <form style={{width:"50%",margin:"10px"}}>
        <label>Id:</label>
        <input type="text" ref={this.cajaNumero} className='form-control' defaultValue={this.props.id}/>
        <label>Nombre:</label>
        <input type="text" ref={this.cajaNombre} className='form-control' defaultValue={this.props.nombre}/>
        <label>Localidad:</label>
        <input type="text" ref={this.cajaLocalidad} className='form-control' defaultValue={this.props.localidad}/>
        <br/>
        <button onClick={this.updateDepartamento} className='btn btn-success'>Actualizar dept</button>
        </form>
      </div>
    )
  }
}
