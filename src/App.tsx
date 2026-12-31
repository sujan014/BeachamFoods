import Footer from './components/Footer';
import { Hero } from './components/Hero';
import { Main_Menu, Pub_Classics, Share_Sides } from './components/Menu';

function App() {
  return (
    <div>
      <Hero />
      <div className="mb-[280px]"></div>
      <Share_Sides />
      <Main_Menu />
      <Pub_Classics />
      <Footer />
    </div>
  );
}

export default App;
