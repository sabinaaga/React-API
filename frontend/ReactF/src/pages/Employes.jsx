import React, { useEffect, useState } from 'react'

import axios from 'axios';
import {
  Button,
  Table
} from 'reactstrap';
import AddEmploye from '../components/common/admin/employee/AddEmploye';
function Employes() {

  const [open, setOpen] = useState(false);

  const create = () => {
    setOpen(true);
  }

  const hide = () => {
    setOpen(false);
  }

  const baseURL = "https://localhost:7056";

  const [employees, setEmployees] = useState([]);

  const getAll = () => {
    axios.get(`${baseURL}/api/Employe/GetAll`).then((response) => {
      setEmployees(response.data)
    });
  }

 const deleteEmploye = (id) => {
  axios.delete(`${baseURL}/api/Employe/Delete/${id}`).then((response) => {
          getAll();
    });
};


  useEffect(() => {
    getAll();
  }, []);

  return (


    <div>
      <div className="container my-3">
        <AddEmploye hide={hide} open={open}  getAll={getAll} />
        <h1 className='text-center'>Employes</h1>
        <Button color='success' className='mx-2' onClick={create}> Create</Button>

        <Table
        >
          <thead>
            <tr>

              <th>
                FullName
              </th>
              <th>
                Adress
              </th>
              <th>
                Date
              </th>
            </tr>
          </thead>
          <tbody>
            {
              employees.map(function(item, i){
                   return <tr key={i}>

              <td>
               {item.fullName}
              </td>
              <td>
               {item.adress}
              </td>
              <td>
              {item.date}
              </td>
              <td>
                <Button color='info' className='mx-2'> Detail</Button>
                <Button color='primary' className='mx-2'>Edit</Button>
                <Button  onClick={()=>deleteEmploye(item.id)} color='danger' className='mx-2'>Delete</Button>

              </td>
            </tr>
                    
              })
            }
          </tbody>
        </Table>
      </div>
    </div>
  )
}

export default Employes