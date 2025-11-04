import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from './components/Home';
import Login from './components/Login';
import Features from './components/Features';
import Contact from './components/Contact';

/**
 * Main App component with routing configuration
 * All routes are properly configured with their respective components
 */
const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/Features",
      element: <Features />,
    },
    {
      path: "/Contact",
      element: <Contact />,
    },
    {
      path: "/Login",
      element: <Login />,
    },
  ]
);


function App() {

  return <RouterProvider router = {router}/>
}

export default App
