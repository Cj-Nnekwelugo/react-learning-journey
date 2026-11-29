

import Menu from "./components/Menu";
import Features from "./components/Features";
import ContactForm from "./components/ContactForm";
import Counter from "./components/Counter";
import Banner from "./components/Banner";
import Input from "./components/Input"
import LightSwitch from "./components/LightSwitch";

import ProductList from "./components/ProductList";
import CourseForm from "./components/CourseForm";
import TransactionList from "./components/TransactionList";
import WelcomeMessage from "./components/WelcomeMessage";
import BookingForm from "./components/BookingForm";
import StoreList from "./components/StoreList";



function App() {
  return (
    <>
    <Menu />
    <BookingForm />
    <CourseForm />
    <StoreList />
    <Banner />
    <Features />


  
      <WelcomeMessage />
      <TransactionList />
      <ContactForm />
      <Counter />
      

      <div className="w-full flex flex-col items-center gap-11 ">
        <h3 className="font-bold text-4xl">Products</h3>

       <ProductList />
      </div>

      <Input />

      <LightSwitch />
      

     
    </>
  );
}

export default App;
