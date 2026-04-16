import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './src/App.jsx';

try {
    const html = renderToString(React.createElement(App));
    console.log("RENDERED OK!");
} catch (e) {
    console.error("REACT RENDER ERROR:", e.stack);
}
