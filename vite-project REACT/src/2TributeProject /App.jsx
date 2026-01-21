//holds all components of the Tribute Project
import Header from "./HeaderComponent/Header";
import MainSection from "./MainSection/InfoSection/MainSection";
import "./App.css";

function App() {
  return (
    <div className="bg-gradient-to-r from-white-500 to-blue-600 min-h-screen p-4">
        <h1 className="text-3xl font-bold text-black mb-4 text-center">TRIBUTE TO NELSON MANDELA</h1>
        <Header/>
        <MainSection/>
    </div>
  );
}

export default App;