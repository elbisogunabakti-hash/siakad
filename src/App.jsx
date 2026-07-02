
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import './App.css';

function App(){
  return (
    <div style={{ padding: '0 60px', maxWidth: '1440px', margin: '0 auto' }}>
      <Navbar />
      <main>
        <Hero />
      </main>
    </div>
  );
}
export default App;