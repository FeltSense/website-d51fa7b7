import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Velocity Fitness',
  description: 'Austin\'s premier boutique HIIT and cycling studio where high-energy workouts meet real results and an unstoppable community',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
