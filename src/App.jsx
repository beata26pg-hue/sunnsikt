import { Routes, Route } from 'react-router-dom'
import Layout from './layouts/layout';
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Events from "./pages/Events";
import './App.css'

function App() {

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Shop />} />
          <Route path="/butikk" element={<Shop />} />
          <Route path="/produkt/:slug" element={<Product />} />
          <Route path="/handlekurv" element={<Cart />} />
          <Route path="/arrangementer" element={<Events />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
