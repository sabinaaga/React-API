import React, { useState } from 'react'
import axios from 'axios';
import { Button, Form, FormGroup, Input, Label, Modal, ModalBody, ModalFooter, ModalHeader } from 'reactstrap'

function AddEmploye(props) {

  const [fullName, setFullName] = useState("");
  const [adress, setAdress] = useState("");
  const [date, setDate] = useState("");

    const baseURL = "https://localhost:7056";


async function create() {
  const employee = { fullName, adress };
  console.log("📤 Sending employee:", employee);

  try {
    await axios.post(`${baseURL}/api/employe/create`, employee, {
      headers: {
        "Content-Type": "application/json"
      }
    });

    props.getAll(); // 👈 обновляем список!
    props.hide();   // 👈 закрываем модалку
  } catch (error) {
    console.error("❌ Error while creating employee:", error);
  }
}




  const hundlesubmit=(e)=>
  {
       e.preventDefault();
       create();
  }


  


  return (
    <div> <Modal isOpen={props.open} >
      <Form onSubmit={(e)=>hundlesubmit(e)}>
        <ModalHeader >Modal title</ModalHeader>
        <ModalBody>

          <FormGroup>
            <Label for="fullName">
              Full name
            </Label>
            <Input 
              id="fullName"
              name="fullName"
              type="text"
               onChange={(e)=>setFullName(e.target.value)}
            />
          </FormGroup>
          <FormGroup>
            <Label for="adress">
              Adress
            </Label>
            <Input
              id="adress"
              name="adress"

              type="text"
                onChange={(e)=>setAdress(e.target.value)}
             

            />
          </FormGroup>
        
        </ModalBody>
        <ModalFooter>
          <Button type='submit' color="primary" >
            Add
          </Button>{' '}
          <Button color="secondary" onClick={props.hide} >
            Cancel
          </Button>
        </ModalFooter>
      </Form>
    </Modal></div>
  )
}

export default AddEmploye