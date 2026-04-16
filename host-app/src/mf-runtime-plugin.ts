import type { FederationRuntimePlugin } from '@module-federation/enhanced/runtime';

const errorHandlerPlugin: () => FederationRuntimePlugin = () => ({
  name: 'error-handler-plugin',
  errorLoadRemote({ id, error, lifecycle }) {
    console.warn(`[MF] Remote "${id}" failed to load at ${lifecycle}:`, error);

    const Fallback: any = () => {
      throw new Error(`Remote "${id}" is unavailable`);
    };

    const fallbackModule = new Proxy(
      { __esModule: true, default: Fallback },
      {
        get(_target, prop) {
          if (prop === '__esModule') return true;
          if (prop === 'then') return undefined;
          if (typeof prop === 'symbol') return undefined;
          return Fallback;
        },
      }
    );

    return () => fallbackModule;
  },
});

export default errorHandlerPlugin;
