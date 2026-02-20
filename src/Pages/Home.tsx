
import { Container, Row, Col, Button, Navbar} from 'react-bootstrap';
 import { Plus} from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';
import UpcomingBookings from '../Components/Upcoming Bookings/Upcoming Bookings';
import WaitingPatients from '../Components/WaitingPatients/WaitingPatients';
import CurrentPatient from '../Components/CurrentPatient';
import AddBooking from '../Components/AddBooking/AddBooking';
import { useState } from 'react';


const Home = () => {
 const [show,setshow]=useState<boolean>(false)
  return (
    <div className="bg-light min-vh-100 pb-5 overflow-auto" >
      <Navbar  className="mb-4  shadow-sm">
        <Container>
          <Navbar.Brand href="#"> Booking Clinc</Navbar.Brand>
          <Button 
            onClick={()=>setshow(true)}
          variant="light" className="d-flex align-items-center gap-2">
           Add Booking   <Plus size={18} />
          </Button>
        </Container>
      </Navbar>

      <Container>

         <Row className="g-4"> 
          
           <Col lg={4} md={6}>
              <UpcomingBookings/>
          </Col>
         
            <Col lg={4} md={6}>
                <WaitingPatients/>
            </Col>


            <Col lg={4} md={12}>
               <CurrentPatient/>
             </Col>

         </Row> 
  
        <AddBooking show={show} setshow={setshow} />
      </Container>
    </div>
  );
};

export default Home;