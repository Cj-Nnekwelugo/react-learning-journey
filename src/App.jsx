import { Routes, Route } from "react-router";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import QuotesPage from "./pages/QuotesPage";
import ContactPage from "./pages/ContactPage";

function App() {

  return (
    <>
      <Routes>
       <Route path="/" element={<HomePage />} />
       <Route path="/products" element={<ProductsPage />} />
       <Route path="/quotes" element={<QuotesPage />} />
       <Route path="/contact" element={<ContactPage />} />
      </Routes>


   
    </>
  );
}

export default App;
