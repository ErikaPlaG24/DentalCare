import PrescriptionPatient from '../../../components/catalogs/prescriptions/PrescriptionPatient';
import AssistentNavbar from '../../../components/patient/PatientNavar';


const PrescriptionPatientPage = () => {
  return (
    <>    
     <AssistentNavbar />      

      {/* Mueve AppointmentsList fuera del Toolbar */}
      <PrescriptionPatient /> 
     </>

  );

};

export default PrescriptionPatientPage;

