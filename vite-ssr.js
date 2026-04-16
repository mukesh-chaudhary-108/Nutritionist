import { createServer } from 'vite';
import { renderToString } from 'react-dom/server';
import React from 'react';

globalThis.window = { location: { pathname: '/' }, addEventListener: () => { }, removeEventListener: () => { }, matchMedia: () => ({ matches: false }) };
globalThis.document = { createElement: () => ({}), location: { pathname: '/' }, documentElement: { classList: { add: () => { }, remove: () => { } } } };

async function test() {
    const vite = await createServer({
        server: { middlewareMode: true },
        appType: 'custom'
    });

    try {
        const { default: App } = await vite.ssrLoadModule('/src/App.jsx');

        // Attempt rendering
        renderToString(React.createElement(App));
        console.log("RENDER SUCCESS!");
    } catch (e) {
        console.error("----- RENDER FAILED -----");
        console.error(e.stack || e);
    } finally {
        vite.close();
    }
}

test();
