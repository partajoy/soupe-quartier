import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Soupe Locale - Soupes Artisanales à Bruxelles',
  description: 'Découvrez nos soupes préparées avec des légumes locaux du quartier. Commandez facilement et faites-vous livrer !',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="bg-stone-50 text-stone-800">{children}</body>
    </html>
  );
}