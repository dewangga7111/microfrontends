import type { FederationRuntimePlugin } from '@module-federation/enhanced/runtime';

const errorHandlerPlugin: () => FederationRuntimePlugin = () => ({
  name: 'error-handler-plugin',
  errorLoadRemote({ id, error, lifecycle }) {
    console.warn(`[MF] Remote "${id}" failed to load at ${lifecycle}:`, error);

    const Fallback = () => {
      throw new Error(`Remote "${id}" is unavailable`);
    };

    return () => ({
      __esModule: true,
      default: Fallback,
    });
  },
});

export default errorHandlerPlugin;
