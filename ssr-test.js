import React from 'react';
import * as ReactDOMServer from 'react-dom/server';

// Mock browser globals for react-router-dom and others
global.window = {};
global.document = { createElement: () => ({}) };

const run = async () => {
    try {
        const { default: App } = await import('./src/App.jsx');
        console.log('App loaded', typeof App);

        // This will attempt to render your React tree.
        // In Node, react-router-dom BrowserRouter might fail due to lack of window. location, but 
        // usually it throws "window is not defined". If it throws the "got: object" error, we will see the STACK TRACE!
        const StaticRouter = (await import('react-router-dom')).StaticRouter || React.Fragment;

        try {
            ReactDOMServer.renderToString(React.createElement(App));
            console.log("Rendered App successfully!");
        } catch (e) {
            console.error("ReactDOMServer render error:");
            console.error(e);
        }
    } catch (e) {
        console.error("Import error:");
        console.error(e);
    }
}
run();
