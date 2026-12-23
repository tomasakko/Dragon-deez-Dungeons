# Dragon deez Dungeons

A browser app that helps Dungeon Masters run Dungeons & Dragons sessions. The DM manages maps, fog of war and
combat in one window, while the players see only what the DM has revealed in a second window, for example on a TV
or a second monitor.

Built with Angular 22 and TypeScript. It has no backend: everything is saved in the browser and can be exported to a file.

![The DM's battlemap: numbered areas over a dungeon map, with the initiative tracker open on the right](docs/screenshots/battlemap-dm.png)

The same map on the player screen, with unrevealed rooms covered in fog and hit points left out:

![The player screen: three rooms are visible, three are covered in fog, and the turn order runs along the bottom](docs/screenshots/battlemap-player.png)

## Features

**Battlemap**
- Upload a map, draw areas on it and reveal them to the players one at a time.
- Choose which part of the map the players see, and how far it is zoomed in.
- Track initiative, turns and hit points, with an editable statblock for every creature.

**Worldmap**
- Place markers with your own choice of icon, font, size and colours, each visible to the players or hidden from them.
- Link a marker to a battlemap and open it straight from the world map.
- Optional animated clouds, birds, leaves and snow.

**Characters**
- Answer a questionnaire about who a character is, the life they lived and how they fight. The answers lead to a
  background and a class build.
- Create NPC and enemy statblocks from scratch, or start from an existing creature.

**Across the app**
- Search the whole project, switch between three colour themes, and save or load everything as a single project file.

![The world map with markers for towns, a castle and a goblin camp hidden from the players](docs/screenshots/worldmap.png)

### In progress

- Character sheets for levels 1 to 20. The editor and sheet view exist, but the premade builds still need to be filled in.
- Building a character by hand, without the questionnaire.
- Two more apps, Storyteller and Wiki, which already have a place in the sidebar.

## Getting started

You need [Node.js](https://nodejs.org/) 22 (tested with 22.24) and npm.

```bash
git clone https://github.com/tomasakko/Dragon-deez-Dungeons.git
cd Dragon-deez-Dungeons
npm ci
npm start
```

Open <http://localhost:4200>, add a map, and click the eye icon to open the player screen. Allow pop-ups for the
page if the player screen doesn't appear. Both windows must be open in the same browser.

| Command         | What it does                                 |
| --------------- | -------------------------------------------- |
| `npm start`     | Runs the development server                  |
| `npm test`      | Runs the unit tests with Vitest              |
| `npm run build` | Creates a production build in `dist/`        |

## How it works

The suite is a shell with independent apps plugged into it. Apps never import each other; anything they share goes
through the suite, and each app's code is loaded only when it is needed.

```
src/app/
  suite/            Shell: sidebar, tabs, search, project files and the player screen
    suite-apps.ts   Registry of every app and what it plugs into
  apps/<app>/
    domain/         Pure TypeScript: model, rules, saved-data schema and what players may see
    state/          The app's store, its only copy of the data
    sync/           Sends the player view from the DM window to the player window
    suite/          Adapters that connect the app to the shell
    <screens>/      Angular components
  shared/           Storage, window sync, creatures, UI and helpers used by several apps
```

Some decisions behind it:

- **Players can't receive hidden information by accident.** Each app that has a player screen decides what players
  may see in one pure function, `domain/projection.ts`. Area names, statblocks and hit points never leave the DM window.
- **The player screen updates itself.** The player view is derived from the DM's data with Angular signals and sent
  over a typed, versioned `BroadcastChannel`. Data is split into slices, so moving the view doesn't resend the map image.
- **Only one thing is ever on the player screen.** A single "stage" holds what is shown, so apps don't have to
  switch each other off.
- **Old saves keep loading.** Saved data is versioned, validated and migrated. The browser copy (IndexedDB, with
  localStorage as a fallback) and project files use the same format.

### Shared design system

Colours, themes and common components such as dialogs and menus come from
[app-suite](https://github.com/tomasakko/app-suite), a design system shared with
[Crippled Toe](https://github.com/tomasakko/crippled-toe). They are installed from its GitHub releases. To change
one, release a new version of app-suite and update the two URLs in `package.json`.

### Creature data

Creatures come from [`src/assets/creatures/bestiary-mm.json`](src/assets/creatures/bestiary-mm.json), a local copy of
the 5e.tools bestiary. `CreatureService` converts it to the app's own statblock format. To update it, replace the file
with a reviewed newer version and rebuild.

## Credits

- Icons by Lorc, Delapouite and contributors from [game-icons.net](https://game-icons.net), licensed under
  [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
- This work includes material from the System Reference Document 5.2.1 ("SRD 5.2.1") by Wizards of the Coast LLC,
  available at <https://www.dndbeyond.com/srd>. The SRD 5.2.1 is licensed under the
  [Creative Commons Attribution 4.0 International License](https://creativecommons.org/licenses/by/4.0/legalcode).

This is an unofficial fan project, not affiliated with or endorsed by Wizards of the Coast.
