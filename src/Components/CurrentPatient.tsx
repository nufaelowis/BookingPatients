

import {  Card , Button } from "react-bootstrap";
 import {  Phone, Droplet } from 'lucide-react';
import { useClincStore } from "../Store/store";


  
function CurrentPatient() {
const currentpatient =useClincStore((state)=>state.currentPatient)
const finshTratment=useClincStore((state)=>state.finishTreatment)
 

  return (
    <>
      <div className="column-header mb-3">
        <h5 className=" fw-bold"> 🦷 Treating</h5>
      </div>

      {!currentpatient ? (
        <div className="text-muted text-center py-4 animate__animated animate__fadeIn">
          No patient currently in treatment
        </div>
      ) : (
        <Card
          className="
             active-treatment mb-3 border-0 shadow 
             bg-success text-white
            animate__animated
            animate__fadeInLeft"
          style={{ borderRadius: "12px" }}
        >
          <Card.Body>
          
            <div className="mb-2">
              <h5 className="mb-0 fw-bold">{currentpatient.name}</h5>
              <small className="opacity-75">{currentpatient.phone}</small>
            </div>

            <hr className="bg-white" />

         
            <div className="d-flex flex-wrap gap-3 mb-3">
              <div className="d-flex align-items-center gap-1 small">
                <Phone size={14} />
                {currentpatient.phone}
              </div>

              <div className="d-flex align-items-center gap-1 small fw-bold">
                <Droplet size={14} fill="currentColor" />
              {currentpatient?.bloodType}
              </div>
            </div>

          
            <Button
              onClick={finshTratment}
              variant="light"
              className="w-100 text-success fw-bold animate__animated animate__pulse animate__infinite animate__slower"
            >
              Finish Treatment
            </Button>
          </Card.Body>
        </Card>
      )}
    </>
  );
}

export default CurrentPatient