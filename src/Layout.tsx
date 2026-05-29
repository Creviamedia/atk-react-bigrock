import { Outlet } from 'react-router-dom';
import Navbar from './components/navbar';
import Footer from './components/footer';
import GrainOverlay from './components/grain-overlay';
import SmoothScroll from './components/smooth-scroll';

export default function Layout() {
  return (
    <SmoothScroll>
      <GrainOverlay />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
