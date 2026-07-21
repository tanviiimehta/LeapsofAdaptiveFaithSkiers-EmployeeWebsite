import React from 'react';
import { useAuth } from '../Context/AppContext';
import { useNavigate } from 'react-router-dom';

export default function SignOut() {
    const { signout } = useAuth();  
    const navigate = useNavigate();

    const handleSignOut = (e) => {
        signout();
        navigate('/');
    };
  
    return (
      <React.StrictMode>
        <button onClick={handleSignOut}>
            Sign Out
        </button>
      </React.StrictMode>
    );
  }
  