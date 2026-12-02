import  { Toaster } from "react-hot-toast";
import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HeroBanner from "./components/HeroBanner";
import MainLayout from "./components/MainLayout";
import { Suspense } from "react";
import Loading from "./components/Loading";



// Fetch technology data
const dataPromise = fetch("/data.json").then((res) => {
  if (!res.ok) {
    throw new Error("Failed to load technology data");
  }

  return res.json();
});





function App(){
return (
    <div>
    <Navbar  />
    <HeroBanner />
    <Suspense fallback = {<Loading />}>
      <MainLayout dataPromise  = {dataPromise} />
    </Suspense>

    <Footer  />

    <Toaster position="top-right" />
    
   </div>
  );
};

export default App;
