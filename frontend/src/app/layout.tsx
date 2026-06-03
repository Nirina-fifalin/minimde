import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MiniMDE — Model Driven Engineering',
  description: 'Éditeur IDM minimaliste — entités, relations, génération TypeScript',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="bg-canvas text-primary font-sans antialiased overflow-hidden">
        {children}
      </body>
    </html>
  );
}
