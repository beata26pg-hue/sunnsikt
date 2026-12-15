import { Routes, Route } from 'react-router-dom'
import Layout from './layouts/layout';
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Recipes from "./pages/Recipes";
import './App.css'

function App() {

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/butikk" element={<Shop />} />
          <Route path="/produkt/:slug" element={<Product />} />
          <Route path="/handlekurv" element={<Cart />} />
          <Route path="/oppskrifter" element={<Recipes />} />
        </Route>
      </Routes>
      <section id="center">


      </section>
    </>
  )
}

export default App
