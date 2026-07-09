import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from './layouts/RootLayout';
import { Home } from './pages/Home';
import { Produk } from './pages/Produk';
import { Teknologi } from './pages/Teknologi';
import { Simulasi } from './pages/Simulasi';
import { TentangKami } from './pages/TentangKami';

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "produk", element: <Produk /> },
      { path: "teknologi", element: <Teknologi /> },
      { path: "simulasi", element: <Simulasi /> },
      { path: "tentang-kami", element: <TentangKami /> },
    ],
  },
]);
