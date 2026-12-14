import { createBrowserRouter, Navigate } from 'react-router-dom';
import {
  CampaignLayout,
  HomePage,
  RafflesPage,
  RaffleDetailsPage,
  FundraisingPage,
  BingoPage,
  BingoDetailsPage,
  PaymentPage,
} from '../pages/Campaign';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <CampaignLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'inicio', element: <HomePage /> },
      { path: 'campanha.html', element: <Navigate to="/" replace /> },
      { path: 'rifas', element: <RafflesPage /> },
      { path: 'rifas/:id', element: <RaffleDetailsPage /> },
      { path: 'vaquinha', element: <FundraisingPage /> },
      { path: 'bingo', element: <BingoPage /> },
      { path: 'bingo/:id', element: <BingoDetailsPage /> },
      { path: 'pagamento', element: <PaymentPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);
