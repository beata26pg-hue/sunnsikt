import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Recipes from "./pages/Recipes";
import './App.css'

function App() {

  return (
    <>
      <BrowserRouter basename="/sunnsikt">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/butikk" element={<Shop />} />
          <Route path="/produkt/:slug" element={<Product />} />
          <Route path="/handlekurv" element={<Cart />} />
          <Route path="/oppskrifter" element={<Recipes />} />
        </Routes>
      </BrowserRouter>
      <section id="center">


      </section>
    </>
  )
}

export default App
