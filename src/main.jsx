import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import ReturnPage from './pages/Return.jsx';
import Cart from './pages/Cart.jsx';
import SignIn from './pages/SignIn.jsx';
import Deals from './pages/Deals.jsx';
import Shopdeals from './pages/Shopdeals.jsx';
import Games from './pages/Games.jsx';
import Jeans from './pages/Jeans.jsx';
import Shoes from './pages/Shoes.jsx';
import Dress from './pages/Dress.jsx';
import Tishirt from './pages/Tishirt.jsx';

let router = createBrowserRouter([
  {
    path: "/",
    Component: App,
  },
  {
    path: '/return/',
    Component: ReturnPage,
  },
  {
    path: '/cart',
    Component: Cart,
  },
  {
    path: '/signin',
    Component: SignIn,
  },
  {
    path: '/deals',
    Component: Deals,
  },
  {
    path: '/Shopdeals',
    Component: Shopdeals,
  },
  {
    path: '/games',
    Component: Games,
  },
  {
    path: '/Jeans',
    Component: Jeans,
  },
  {
    path: '/Shoes',
    Component: Shoes,
  },
  {
    path: '/dress',
    Component: Dress,
  },
  {
    path: '/Tishirt',
    Component:Tishirt,
  }

]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
