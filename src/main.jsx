import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ReactDOM from 'react-dom/client';
import ContactResponses from './pages/ContactResponses.jsx';
import { Developer } from './pages/Developer.jsx';
import { Activist } from './pages/Activist.jsx';
import BooksPublications from './pages/BooksPublications.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/contact-responses",
    element: <ContactResponses />,
  },
  {
    path: "/developer",
    element: <Developer />,
  },
  {
    path: "/activist",
    element: <Activist />,
  },
  {
    path: "/books-and-publications",
    element: <BooksPublications />,
  }
])


ReactDOM.createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
);