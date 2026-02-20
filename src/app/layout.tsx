import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const socialImage = PlaceHolderImages.find(p => p.id === 'social-share');
const socialImageUrl = socialImage?.imageUrl || '/placeholder.png';


export const metadata: Metadata = {
  title: 'InsightSelf - Comparación Autopercepción vs IA',
  description: 'Una encuesta para explorar la diferencia entre cómo te ves a ti mismo y cómo una IA te percibe.',
  metadataBase: new URL('https://insightself-app.vercel.app'), // Replace with your actual domain
  openGraph: {
    title: 'InsightSelf - Comparación Autopercepción vs IA',
    description: 'Explora la autopercepción frente a la percepción de la IA a través de esta encuesta interactiva.',
    images: [
      {
        url: socialImageUrl,
        width: 1200,
        height: 630,
        alt: 'Representación abstracta de la autopercepción y la inteligencia artificial',
      },
    ],
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'InsightSelf - Comparación Autopercepción vs IA',
    description: '¿Coincide tu autopercepción con la de una IA? Participa en nuestra encuesta y descúbrelo.',
    images: [socialImageUrl],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
