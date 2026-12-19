import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { SUITE_THEMES, provideSuiteThemes } from '@tomasakko/suite-ui-angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideClientHydration(),
    // App suite themes this app offers (grey, bordeaux, dark blue; not cyber). Same key as index.html.
    provideSuiteThemes({
      themes: SUITE_THEMES.filter((theme) => theme.id !== 'cyber'),
      defaultId: 'grey',
      storageKey: 'dnd-suite-theme',
    }),
  ],
};
