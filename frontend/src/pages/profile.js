import React from 'react';
import EditProfile from '../components/profile/EditProfile';
import { authMiddleware } from '../utils/authMiddleware';

const ProfilePage = ({ userId }) => {
  return <EditProfile userId={userId} />;
};

export const getServerSideProps = authMiddleware(async (context) => {
  const { req } = context;
  const userId = req.user.userId;

  return {
    props: { userId },
  };
});

export default ProfilePage;