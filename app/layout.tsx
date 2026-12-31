import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/archivo/wdth.css';
import './globals.css';

const title = 'Sujal Sharma, Cloud & DevOps Engineer';
const description =
  'Cloud and DevOps engineer building distributed applications and running them on Kubernetes with Terraform, Jenkins, Argo CD, Istio and Prometheus.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website' },
};

export const viewport: Viewport = {
  themeColor: '#eeb42f',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
