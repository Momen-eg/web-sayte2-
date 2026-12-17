import { useState } from 'react';
import catalogJson from './data/catalog.json';
import type { CatalogData } from './types/catalog';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PackageCatalog } from './components/PackageCatalog';
import { CustomOrderBox } from './components/CustomOrderBox';
import { HowToOrder } from './components/HowToOrder';
import { TrustAndPayments } from './components/TrustAndPayments';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';

const catalog = catalogJson as CatalogData;

export default function App() {
  const [playerId, setPlayerId] = useState('');
  const [preferredPayment, setPreferredPayment] = useState('');

  return (
    <div className="min-h-screen bg-[#0D0F14] text-slate-100">
      <Header storeName={catalog.store.name} />

      <main>
        <Hero phoneDisplay={catalog.store.phoneDisplay} />

        <PackageCatalog
          categories={catalog.categories}
          packages={catalog.packages}
          paymentMethods={catalog.paymentMethods}
          playerId={playerId}
          onPlayerIdChange={setPlayerId}
          preferredPayment={preferredPayment}
          onPreferredPaymentChange={setPreferredPayment}
        />

        <CustomOrderBox
          playerId={playerId}
          preferredPayment={preferredPayment}
        />

        <HowToOrder phoneDisplay={catalog.store.phoneDisplay} />

        <TrustAndPayments
          paymentMethods={catalog.paymentMethods}
          deliveryWindow={catalog.store.deliveryWindow}
        />

        <FaqSection faqs={catalog.faqs} />
      </main>

      <Footer store={catalog.store} />

      <FloatingWhatsApp phoneDisplay={catalog.store.phoneDisplay} />
    </div>
  );
}
