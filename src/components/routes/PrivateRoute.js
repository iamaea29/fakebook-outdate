import React from 'react'
import * as allRoutes from './index'
import rolesConfig from '../../config/roles'
import { Route, useNavigate } from 'react-router-dom';
import { Navigate } from 'react-router-dom'

const PrivateRoute = ({ role }) => {
  const navigate = useNavigate();
  const [allowedRoutes, setAllowedRoutes] = React.useState([]);

  React.useEffect(() => {
    if (role) {
      setAllowedRoutes(rolesConfig[role].routes);
    } else {
      navigate('/login');
    }
  }, [role, navigate]);

  return (
    <>
      {allowedRoutes.map(route => {
        const RouteComponent = allRoutes[route.component];
        return <Route key={route.url} path={route.url} element={<RouteComponent />} />;
      })}
      {role === "guest" ? <Navigate to='/login' /> : null}
    </>
  );
};

export default PrivateRoute;
