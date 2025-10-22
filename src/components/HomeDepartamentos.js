import React, { Component } from 'react'
import axios from 'axios'
import Global from '../Global'
import loadingImage from './../assets/images/loading.jpg'//importamos imagen de carga o gif
import { NavLink } from 'react-router-dom';

export default class HomeDepartamentos extends Component {

    url=Global.apiDepartamentos;

    state={
        departamentos:[],
        status:false
    }

    lodDepartamentos=()=>{
        let request="api/departamentos"
        axios.get(this.url+request).then(response=>{
            console.log("Leyendo departamentos");
            this.setState({
                status:true,
                departamentos:response.data
            })
        })
    }
    componentDidMount=()=>{
        this.lodDepartamentos();
    }

    deleteDepartamentos=(idDepartamento)=>{
        let request="api/departamentos/ "+idDepartamento;
        console.log(idDepartamento);
        axios.delete(this.url+request).then(response=>{
            console.log("Eliminado: ")
            this.lodDepartamentos();
        })
    }

  render() {
    if(this.state.status==false){
         return (<img src={loadingImage} alt='loading...'style={{width:"100px",height:"100px"}} />)
       
    }else{
         return (
        <div>
            <h1>HomeDepartamentos</h1>
            <div className="table-responsive">
                <table className="table table-primary" >
                    <thead>
                        <tr>
                            <th scope="col">Id</th>
                            <th scope="col">Nombre</th>
                            <th scope="col">Localidad</th>
                            <th scope='col'></th>
                        </tr>
                    </thead>
                    <tbody>
                        {//cargamos el dibujo
                            this.state.departamentos.map((dept,index)=>{
                                return(
                                    <tr key={index}>
                                        <td>{dept.numero}</td>
                                        <td>{dept.nombre}</td>
                                        <td>{dept.localidad}</td>
                                        {/* LO HAREMOS DE ESTA MANERA PARA PROBAR A ENVIAR MÁS PARAMS POR URL */}
                                        <td><NavLink to={"/updatedept/"+dept.numero+"/"+
                                            dept.nombre+"/"+
                                            dept.localidad} className="btn btn-info">Update</NavLink>
                                            <button className='btn btn-danger' onClick={()=>{
                                                this.deleteDepartamentos(dept.numero);
                                            }}>Eliminar</button>
                                        </td>
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </table>
            </div>
            
        </div>
        )
    }//fin else
  }
}
