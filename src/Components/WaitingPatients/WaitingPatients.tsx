
import {  Card, Badge, Button } from 'react-bootstrap';
 import {  Clock, Play } from 'lucide-react';
import { useClincStore } from '../../Store/store';

function WaitingPatients() {
  
 const waitingList = useClincStore((state)=> state.patients)
 const SetCurrentPatient =useClincStore((state)=>state.setCurrentPatient)
  return (
    <div>
         
            <div className=" mb-3">
              <h5 className=" w-bold">  ⏳ Waiting
              </h5>
            </div>
          { waitingList.filter((patient)=>(patient.status=="waiting")).map((p)=>
                      (

                 <Card 
                      key={p.id}
                        className="
                          animate__animated animate__fadeInLeft
                   "
                   style={{ borderRadius: "12px" }}
                         >
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start">
                    <h6 className="fw-bold"
                    style={{ fontSize: "18px" }}
                    >{p.name}</h6>
                   
                    
            <Badge bg={`${p.bookingType=="Emergency" ?   "warning" : p.bookingType=="Scheduled"? "dark":"info"}`} className="px-2 py-1 small">
              {p.bookingType}
            </Badge>
                  </div>
                  <div className="small text-muted mb-2">
                    <Clock size={14} /> {p.bookingDate}
                  </div>
                  <div className='d-flex justify-content-between align-items-start'>
                       <Button
                  onClick={()=>SetCurrentPatient(p.id)}
                  variant="success" size="sm" className="  rounded-pill px-3 w-50 mt-2 d-flex align-items-center justify-content-center gap-2">
                    <Play size={16}  /> MoveToTreatment
                  </Button>
                 
                  </div>
               
                </Card.Body>
              </Card>
            
                      )
                  )}
    </div>
  )
}

export default WaitingPatients