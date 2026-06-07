import Navbar from './Navbar';
import Hero from './Hero';
import LogoRow from './LogoRow';

const App = () => {
  return (
    <div className="relative h-[600px] overflow-hidden">
<img 
  src="/wave-fallback-desktop.png" 
  className="absolute top-0 right-[0%] z-5 h-full object-cover object-bottom"
/>
      <div className="relative z-10 pt-2">
        <Navbar />
        <Hero />
      </div>
      <div className="relative z-0">
        <LogoRow />
      </div>
    </div>
  );
};

export default App;
