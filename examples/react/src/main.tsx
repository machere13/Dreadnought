import { Parity } from './Parity.tsx';
import '../../queue/parity.css';
import { createRoot } from 'react-dom/client';
import { App } from './App.tsx';
import './page.css';

createRoot(document.getElementById('root')!).render(
  new URLSearchParams(location.search).has('parity') ? <Parity /> : <App />,
);
