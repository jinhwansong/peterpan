import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles.css';
import SituationGame from './SituationGame.jsx';

const root = document.getElementById('root');
const game = (
  <React.StrictMode>
    <SituationGame />
  </React.StrictMode>
);
if (root.hasChildNodes()) {
  ReactDOM.hydrateRoot(root, game);
} else {
  ReactDOM.createRoot(root).render(game);
}
