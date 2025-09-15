import React, { useEffect, useState } from 'react';
let view;
try {
  // @ts-ignore: available at runtime in Forge
  view = require('@forge/bridge').view;
} catch (e) {
  // running locally without Forge bridge
  view = null;
}
import View from './View';
import Edit from './Edit';

function App() {
  const [context, setContext] = useState(null);

  useEffect(() => {
    if (view && view.getContext) {
      view.getContext().then(setContext).catch(() => setContext(null));
    } else {
      // provide a default local context so the app can render when running with react-scripts
      setContext({ extension: { entryPoint: 'view' } });
    }
  }, []);

  if (context === null) {
    return 'Loading...';
  }

  return context.extension && context.extension.entryPoint === 'edit' ? <Edit/> : <View/>;
}

export default App;
