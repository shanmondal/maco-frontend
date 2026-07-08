import { Outlet } from 'react-router-dom';

import Navbar from './Navbar';
import Footer from './Footer';

export default function MainLayout() {
  return (
    <>
    <div className='overflow-x-clip'>
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />
      </div>
    </>
  );
}
