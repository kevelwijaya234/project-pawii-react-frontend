import { Outlet } from "react-router";

function ProtectedLayout() {
  return (
    <main>
      <Outlet />
    </main>
  );
}

export default ProtectedLayout;
