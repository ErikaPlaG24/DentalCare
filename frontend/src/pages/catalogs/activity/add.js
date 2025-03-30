import Head from 'next/head';
import AddActivity from '../../../components/catalogs/activities/AddActivity';

const AddActivityPage = () => {
  return (
    <>
      <Head>
        <title>Add Activity</title>
        <meta name="description" content="Add a new activity to the catalog" />
      </Head>
      <AddActivity />
    </>
  );
};

export default AddActivityPage;
