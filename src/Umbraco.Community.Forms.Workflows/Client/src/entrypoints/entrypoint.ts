import { type UmbEntryPointOnInit, type UmbEntryPointOnUnload } from '@umbraco-cms/backoffice/extension-api';
import { UMB_AUTH_CONTEXT } from '@umbraco-cms/backoffice/auth';
import { client } from '../generated';

export const onInit: UmbEntryPointOnInit = (_host, _extensionRegistry) => {
  // Umbraco 19 authenticates the Management API with the back-office cookie rather than a bearer token.
  // configureClient points the generated client at the server, sends the cookie (credentials: 'include')
  // and binds the back office's own response interceptors (401 retry, error notifications).
  _host.consumeContext(UMB_AUTH_CONTEXT, (authContext) => {
    if (!authContext) {
      console.warn('Umbraco Forms Community Workflows: Auth context not available');
      return;
    }

    authContext.configureClient(client);
  });
};

export const onUnload: UmbEntryPointOnUnload = (_host, _extensionRegistry) => {
};
