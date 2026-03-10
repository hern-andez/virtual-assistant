import { useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import UserLoggin from "../../ui/page-components/login";

const router = createBrowserRouter([
  {
    path: "/",
    element: <div></div>,
  },
]);

function App() {
  const token = localStorage.getItem("jwt");
  const [isLogged, setIsLogged] = useState(token === null ? false : true);
  const [startApp, setStartApp] = useState(false);

  return isLogged && startApp ? (
    <RouterProvider router={router} />
  ) : (
    <UserLoggin logged={isLogged} setIsLogged={setIsLogged} setStartApp={setStartApp} />
  );
}

export default App;
