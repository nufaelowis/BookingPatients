

import  { useState, type ChangeEvent } from 'react';
import { Modal, Button, Form, Row, Col,Toast } from 'react-bootstrap';
import { useClincStore } from '../../Store/store';
import type  { Patient } from '../../Types/Patient';




 const initialData: Patient = {
    id:"",
    name: '',
    phone: '',
    bloodType: '',
    bookingType: 'Scheduled',
    bookingDate:  '',
    status:'upcoming'
  };
interface AddPatientModalProps {
  show: boolean;
  setshow: (value: boolean) => void;
}

const AddBooking= ({show,setshow} :  AddPatientModalProps) => {

    const [formData, setFormData] = useState<Patient>(initialData);

     const addpatient = useClincStore((state) => state.addBooking)
// const [errors, setErrors] = useState<{ name؟: string }>({});
const [showToast, setShowToast] = useState(false);
 
function AddPatient(e:React.SubmitEvent<HTMLFormElement>)
{
    e.preventDefault()
      handleClose() 
       setShowToast(true); 
  addpatient(formData)
  setFormData(initialData)

}
     
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target 
  
    setFormData((prev) => ({
      ...prev,          
      [name]: value     
    }));
  };
 function handleClose()
 {
   setFormData(initialData)
 setshow(false)

 }
 

  return (
<>

<Modal
  show={show}
  onHide={handleClose}
  centered
  size="lg"
  backdrop="static"
   className="
animate__animated animate__zoomIn animate__faster
   "
     animation={false}
>
   

 
  <Modal.Header closeButton className="bg-primary text-white">
    <Modal.Title className="fw-bold">
      Add New Patient Booking
    </Modal.Title>
  </Modal.Header>

  <Modal.Body className="p-4 ">
    <Form onSubmit={AddPatient}>
      <Row className="g-3">

     
        <Col md={12}>
          <Form.Group>
            <Form.Label className="fw-bold">Full Name</Form.Label>
            <Form.Control
              type="text"
              name="name"
              placeholder="Enter patient full name"
              value={formData.name}
              onChange={handleChange}
              required
           
                 
            />
           
          </Form.Group>
        </Col>

      
        <Col md={6}>
          <Form.Group>
            <Form.Label className="fw-bold">Phone Number</Form.Label>
            <Form.Control
              type="text"
              name="phone"
              placeholder="09xxxxxxxx"
              value={formData.phone}
              onChange={handleChange}
              
            />
          
          </Form.Group>
        </Col>

      
        <Col md={6}>
          <Form.Group>
            <Form.Label className="fw-bold">Blood Type</Form.Label>
            <Form.Select
              name="bloodType"
              value={formData.bloodType}
              onChange={handleChange}
          
            >
              <option value="">Select blood type</option>
              <option>A+</option>
              <option>A-</option>
              <option>B+</option>
              <option>B-</option>
              <option>O+</option>
              <option>O-</option>
              <option>AB+</option>
              <option>AB-</option>
            </Form.Select>
         
          </Form.Group>
        </Col>

    
        <Col md={6}>
          <Form.Group>
            <Form.Label className="fw-bold">Booking Type</Form.Label>
            <Form.Select
              name="bookingType"
              value={formData.bookingType}
              onChange={handleChange}
            >
              <option value="Scheduled">Scheduled (Phone)</option>
              <option value="Direct">Direct (Clinic)</option>
              <option value="Emergency">Emergency</option>
            </Form.Select>
          </Form.Group>
        </Col>

      
        <Col md={6}>
          <Form.Group>
            <Form.Label className="fw-bold">Booking Date & Time</Form.Label>
            <Form.Control
              type="datetime-local"
              name="bookingDate"
              required
              value={formData.bookingDate}
              onChange={handleChange}
            
            />
           
          </Form.Group>
        </Col>

      </Row>

  <Modal.Footer className="border-0 p-4">
 
       <Button variant="secondary"onClick={handleClose} >
      Cancel
    </Button>
    <Button 
    type='submit'
      disabled={!formData.name || !formData.bookingDate}
    variant="primary"
     className="fw-bold animate__animated animate__pulse animate__infinite animate__slow " 


    >
        Confirm Booking
      
    </Button>
  </Modal.Footer>
  
   </Form>
  </Modal.Body>
 
   
</Modal>
<Toast
  onClose={() => setShowToast(false)}
  show={showToast}
  delay={2000}
  autohide
  bg="success"
  className="position-fixed bottom-0 end-0 m-4 text-white"
>
  <Toast.Body className="fw-bold">
    Patient added successfully
  </Toast.Body>
</Toast>
</>
  );
};

export default AddBooking;
