import React from 'react';
import Profile from '../components/profile/Profile';
import { authMiddleware } from '../utils/auth';
import ProfileMenu from '../components/layout/ProfileMenu';

const ProfilePage = ({ userId }) => {
  return <Profile />;
};

export default ProfilePage;