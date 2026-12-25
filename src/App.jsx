import Navbar from "./components/Navbar";
import Hero from './components/Hero';
import "./index.css"
//import Features from './components/Features';
import Cards from './components/Cards';
import BookIntro from "./components/BookIntro";
import BookPreview from "./components/BookPreview";
import StoryJourney from "./components/StoryJourney";

function App() {
  return (
     <div>
    <Navbar/>
    <Hero/>
<Cards/>
<BookIntro/>
<BookPreview/>
<StoryJourney/>


  </div> );
}

export default App;