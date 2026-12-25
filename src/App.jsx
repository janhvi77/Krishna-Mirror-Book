import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import "./index.css";
//import "./index.css"
//import Features from './components/Features';
import Cards from "./components/Cards";
import BookIntro from "./components/BookIntro";
import BookPreview from "./components/BookPreview";
import StoryJourney from "./components/StoryJourney";

import AboutAuthor from "./components/AboutAuthor";
import OrderNow from "./components/OrderNow";
import MusicPlayer from "./components/MusicPlayer";
import Contact from "./components/Contact/Contact";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Cards />
      <BookIntro />
      <BookPreview />
      <StoryJourney />
      <AboutAuthor />
<Contact/>
      <OrderNow />
      <MusicPlayer />
    </div>
  );

}

export default App;
