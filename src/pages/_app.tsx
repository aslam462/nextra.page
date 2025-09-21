// pages/_app.tsx
import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import Navigation from '@/components/Nav/Navigation';
import Footer from '@/components/Footer/Footer';
import { CartProvider } from '@/context/CartContext';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <CartProvider>
      <Navigation />
      <main>
        <Component {...pageProps} />
      </main>
      <Footer />
    </CartProvider>
  );
}
