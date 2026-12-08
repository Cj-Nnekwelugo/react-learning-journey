import { Routes, Route } from "react-router";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import QuotesPage from "./pages/QuotesPage";
import ContactPage from "./pages/ContactPage";
import DashboardLayout from "./components/DashboardLayout";
import ProfilePage from "./components/ProfilePage";
import DashboardPage from "./components/DashboardPage";


function App() {

  return (
    <>
      <Routes>
       <Route path="/" element={<HomePage />} />
       <Route path="/products" element={<ProductsPage />} />
       <Route path="/quotes" element={<QuotesPage />} />
       <Route path="/contact" element={<ContactPage />} />



       <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>

        
      </Routes>

      

   
    </>
  );
}

export default App;
