import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Revati Global | Industrial Thermal & HVAC Engineering',
    short_name: 'Revati Global',
    description:
      'Industrial process heating, steam boilers, commercial heat pumps, cleanroom HVAC, and turnkey mechanical piping solutions.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#645394',
    icons: [
      {
        src: '/icon.png',
        sizes: '64x64',
        type: 'image/png',
      },
      {
        src: '/apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
