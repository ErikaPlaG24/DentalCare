import React from 'react';
import Dashboard from '../components/dashboard/Dashboard';
import { authMiddleware } from '../utils/authMiddleware';

const DashboardPage = ({ handleError }) => {
  return <Dashboard handleError={handleError} />;
};

export const getServerSideProps = authMiddleware(async (context) => {
  return {
    props: {},
  };
});

export default DashboardPage;