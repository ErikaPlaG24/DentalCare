import ActivityList from '../../../components/catalogs/activities/ActivitiesList';
import AssistentNavbar from '../../../components/assistent/AssistentNavbar';

const ActivityListPage = () => {
  return (
    <>    
     <AssistentNavbar />      

      {/* Mueve AppointmentsList fuera del Toolbar */}
      <ActivityList />
    </>
  );
};

export default ActivityListPage;