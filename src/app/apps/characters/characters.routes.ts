import { inject, isDevMode } from '@angular/core';
import { Routes, UrlMatchResult, UrlSegment } from '@angular/router';
import { BuildsStore } from './state/builds.store';
import { CharactersStore } from './state/characters.store';

/**
 * `/characters` and `/characters/<id>` share one route, so picking another character keeps the screen.
 * The selected character is in the address, so the tab returns to it.
 */
function listOrCharacter(segments: UrlSegment[]): UrlMatchResult | null {
  if (segments.length === 0) {
    return { consumed: [] };
  }
  return segments.length === 1 ? { consumed: segments, posParams: { id: segments[0] } } : null;
}

export const CHARACTERS_ROUTES: Routes = [
  {
    path: 'builds',
    title: 'Fill in builds',
    canMatch: [() => isDevMode()],
    resolve: { buildsReady: () => inject(BuildsStore).ensureLoaded() },
    loadComponent: () => import('./builds-screen/builds-screen').then((m) => m.BuildsScreen),
  },
  {
    matcher: listOrCharacter,
    title: 'Characters',
    resolve: {
      charactersReady: () => inject(CharactersStore).ensureRestored(),
      buildsReady: () => inject(BuildsStore).ensureLoaded(),
    },
    loadComponent: () =>
      import('./characters-screen/characters-screen').then((m) => m.CharactersScreen),
  },
];
