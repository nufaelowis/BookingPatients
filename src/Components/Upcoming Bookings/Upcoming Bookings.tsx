
import {  Card,Badge,Button } from "react-bootstrap";
 import {  Clock } from 'lucide-react';

import {useClincStore} from "../../Store/store"



   
function UpcomingBookings() {
const UpcomingPatients=useClincStore((state)=>state.patients)
const movetowaiting =useClincStore((state)=>state.moveToWaiting)
const cancleBooking =useClincStore((state)=>state.cancelBooking)
  return (

    <div>
  <div className=" mb-2">
    <h6 className=" fw-bold mb-3">
    🗓️  Upcoming Bookings 
    </h6>
  </div>

  {UpcomingPatients
    .filter((p) => p.status === "upcoming")
    .map((p) => (
      <Card
        key={p.id}
        className="
        
        animate__bounceOutLeft
        patient-card mb-2 border-0 shadow-sm  border-start animate__animated animate__fadeInUp  "
        style={{ borderRadius: "12px" }}
      >
        <Card.Body className="p-3">
          
       
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h6 className="fw-semibold mb-0" style={{ fontSize: "18px" }}>
              {p.name}
            </h6>

            <Badge bg="dark" className="px-2 py-1 small">
              {p.bookingType}
            </Badge>
          </div>

          <div className="small text-muted mb-3 d-flex align-items-center">
            <Clock size={13} className="me-1" />
            {p.bookingDate}
          </div>

          <div className="d-flex justify-content-end gap-2">
            <Button
              onClick={() => cancleBooking(p.id)}
              variant="outline-danger"
              size="sm"
              className="rounded-pill px-3"
            >
              
              Cancel
            </Button>
              <Button
              onClick={()=>movetowaiting(p.id)}
              variant="success"
              size="sm"
              className="rounded-pill px-3"
            >
               
             MoveTowaiting
            </Button>
          </div>

        </Card.Body>
      </Card>
    ))}
</div>

  )
}

export default UpcomingBookings