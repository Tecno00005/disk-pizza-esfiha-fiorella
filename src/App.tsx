import { CartDrawer } from './components/CartDrawer';
import { Checkout } from './components/Checkout';
import { FloatingActions } from './components/FloatingActions';
import { Header } from './components/Header';
import { ProductModal } from './components/ProductModal';
import { CartProvider } from './hooks/useCart';
import { UIProvider } from './hooks/useUI';
import { About } from './sections/About';
import { FlavorGuide } from './sections/FlavorGuide';
import { Footer } from './sections/Footer';
import { Hero } from './sections/Hero';
import { InfoSection, InfoSheet } from './sections/Info';
import { Menu } from './sections/Menu';

export default function App() {
  return (
    <CartProvider>
      <UIProvider>
        <a href="#cardapio" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-cream">
          Pular para o cardápio
        </a>
        <Header />
        <main>
          <Hero />
          <Menu />
          <FlavorGuide />
          <About />
          <InfoSection />
        </main>
        <Footer />
        <FloatingActions />
        <ProductModal />
        <CartDrawer />
        <Checkout />
        <InfoSheet />
      </UIProvider>
    </CartProvider>
  );
}
