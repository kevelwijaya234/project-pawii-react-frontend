import React, { useEffect } from 'react'
import { Outlet, useNavigate} from 'react-router'

function ProtectedLayout() {
const navigate = useNavigate();
    useEffect(() => {
    const isLogin = localStorage.getItem('paw2-auth-token');
        if (!isLogin) {
            navigate('/home');
        }
    }, [navigate]);

    return (
        <main>
            <Outlet />
        </main>
  )
}

export default ProtectedLayout