import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import { getSiteSettings } from "@/lib/data";

export default async function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    <div className="min-h-dvh flex flex-col w-full">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-grow w-full focus:outline-none">
        {children}
      </main>
      <Footer />
      <WhatsAppFloat phoneNumber={settings.whatsapp} />
    </div>
  );
}
