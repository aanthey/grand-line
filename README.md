# Grand Line — Marine Headquarters Wanted Registry

Grand Line is a One Piece fan project that presents character and bounty records as an in-universe Marine Headquarters database. Browse wanted posters, search for characters, and open individual dossiers using live data from the One Piece API.

**[View the live registry on Vercel](https://grand-line-lake.vercel.app/)**

## Features

- Browse active bounties on the most-wanted board.
- Search for characters by name with live filtering and autocomplete suggestions.
- Display character portraits and bounties on parchment-style wanted posters.
- Filter the current page to characters with bounties and sort by highest or lowest bounty.
- Navigate through records 12 at a time using Previous and Next. New searches start on page one.
- Click a poster to open a character dossier with affiliations, origin, status, age, height, Devil Fruit information, and bounty history when available.
- Click the Marine Headquarters logo or Clear to return to the first page of the main registry.
- View dedicated loading, empty, and error states with a retry option.

## Tech stack

- React 19
- Vite 7
- JavaScript (ES modules)
- CSS
- Fetch API
- Vercel for deployment

## Getting started

Requires Node.js 22.12 or newer and npm.

```bash
git clone https://github.com/aanthey/grand-line.git
cd grand-line
npm ci
npm run dev
```

Open the local URL printed by Vite, usually [http://localhost:5173](http://localhost:5173).

Build and preview the production version with these commands.

```bash
npm run build
npm run preview
```

The production build is generated in the `dist` directory.

## API

Grand Line uses the public [One Piece API](https://www.onepieceapi.com/documentation). Requests are made directly from the browser and require no API key.

The base URL is `https://www.onepieceapi.com/api`.

| Endpoint | Purpose |
| --- | --- |
| `GET /bounties?isActive=true&sort=high` | Browse the most-wanted characters by active bounty |
| `GET /characters?q={name}` | Search characters and retrieve autocomplete suggestions |
| `GET /characters/{id}` | Retrieve the full character dossier |

List requests use the API's pagination parameters and total-count header. Character search results already include dossier data, while dossiers opened from the most-wanted board retrieve character details on demand.

## Async data handling

The `useFetch` hook manages network requests, loading states, errors, cancellation, and retrying failed requests. The `useDebounce` hook waits 300 milliseconds after typing before requesting autocomplete suggestions.

To test the error state, click **Trigger error demo** on the bounty board. The app requests a nonexistent character and receives a 404 response. Click **Retry** to restore the registry.

## Project structure

| File or directory | Purpose |
| --- | --- |
| `src/App.jsx` | Registry layout, search, pagination, and selected character state |
| `src/api.js` | API URLs and response normalization |
| `src/posters.js` | Local poster filtering and sorting |
| `src/components/` | Wanted posters, dossiers, search, board controls, pagination, and status components |
| `src/hooks/` | Reusable data-fetching and debounce hooks |
| `src/styles.css` | Marine registry theme and responsive layout |

## Credits

Character data and portraits are provided by the One Piece API. Grand Line is an unofficial fan project inspired by *One Piece*.
