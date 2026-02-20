import {create} from 'zustand'
import type { Patient}  from '../Types/Patient';
import {v4 as uuidv4} from 'uuid'
import { persist } from "zustand/middleware";
interface StoreState {
    patients:Patient[];
    currentPatient: Patient | null
    addBooking: (patient:Patient) =>void 
    moveToWaiting : (id:string)=>void
    setCurrentPatient:(id:string)=>void
    finishTreatment:()=>void
    cancelBooking:(id:string)=>void
}

export const useClincStore = create<StoreState>()(
  persist(
    (set, get) => ({
   
patients :[  
    
 


],

currentPatient:null,
  addBooking: (patient) => {
    const status=patient.bookingType === "Scheduled" ?
     "upcoming" : "waiting";
    set((state) => ({
      patients: [ ...state.patients,{ ...patient ,id:uuidv4(),status}],
    }));
  },

  setCurrentPatient:(PatientId)=>{
    const { currentPatient ,patients} =get();
  const patient = patients.find((patient)=> PatientId===patient.id && patient.status==="waiting")
  if (currentPatient) return;
   if(!patient) return
 set({
  patients:patients.filter((patient)=>PatientId !=patient.id),
  currentPatient:{...patient,status:"treating"}
 })

  },
  moveToWaiting: (id) => {
    set((state) => ({
      patients: state.patients.map((patient) =>
        patient.id === id ? { ...patient, status: "waiting" } : patient
      ),
    }));
  },
  
 finishTreatment: () => set({ currentPatient: null }),

    cancelBooking: (id) => {
    set((state) => ({
      patients: state.patients.filter(
        (patient) => !(patient.id === id && patient.status === "upcoming")
      ),
    }));
  },
   
}),

  {
      name: "clinic-storage", 
    }
  )

);

