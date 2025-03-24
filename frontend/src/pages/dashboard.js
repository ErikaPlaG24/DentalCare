import React, { useContext, useEffect } from 'react';
import { useRouter } from 'next/router';
import { AuthContext } from '../context/authcontext';
import {Button} from '@mui/material';

const Dashboard = () => {
  const { isAuthenticated } = useContext(AuthContext);
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return <p>Loading...</p>;
  }
  const handleNavigateToCatalogs = () => {
    router.push('/catalogs');
  };
  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome to the dashboard!</p>
      <Button
        variant="contained"
        color="primary"
        onClick={handleNavigateToCatalogs}
        sx={{ mt: 2 }}
      >
        Go to Catalogs
      </Button>
    </div>
  );
};

export default Dashboard;