import { OrderProvider } from './context/OrderContext';
import Navbar from './components/Navbar';
import MenuOverlay from './components/MenuOverlay';
import OrderDrawer from './components/OrderDrawer';
import Toast from './components/Toast';
import ScrollStage from './components/ScrollStage';
import LineUp from './components/LineUp';
import Exploded from './components/Exploded';
import TheStack from './components/TheStack';
import Sear from './components/Sear';
import Craft from './components/Craft';
import Cut from './components/Cut';
import Story from './components/Story';

function App() {
  return (
    <OrderProvider>
      <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh', position: 'relative' }}>
        <Navbar />
        <Toast />
        <MenuOverlay />
        <OrderDrawer />

        <main id="main-content" tabIndex={-1}>
          {/* 01 — BUILD */}
          <ScrollStage />

          {/* 02 — LINE-UP */}
          <LineUp />

          {/* 03 — EXPLODED */}
          <Exploded />

          {/* 04 — THE STACK */}
          <TheStack />

          {/* 05 — SEAR */}
          <Sear />

          {/* 06 — CRAFT */}
          <Craft />

          {/* 07 — CUT */}
          <Cut />

          {/* 08 — STORY */}
          <Story />
        </main>
      </div>
    </OrderProvider>
  );
}

export default App;
