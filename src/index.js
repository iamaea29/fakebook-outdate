import React from 'react';
import './index.css';
import 'antd/dist/reset.css';
import App from './App';
import { HashRouter } from 'react-router-dom'
import store from './redux/store/store'
import { Provider } from 'react-redux'

import { createRoot } from 'react-dom/client';

const container = document.getElementById('root');
const root = createRoot(container);
root.render(
  <Provider store={store}>
    <HashRouter>
      <App />
    </HashRouter>
  </Provider>
);