# MCC Church App

Interactive design preview for Midlands Christian Centre, Estcourt, KwaZulu-Natal.

This is a review prototype, not a production church system. All people, events and requests are fictional. Changes reset on reload. The staff demo switch is not authentication. Do not enter real personal or pastoral information.

## Review the app

Open `mcc-mockup/index.html` in a browser, or run `npm start` and visit the printed local address. No dependency installation is required.

- Church app: upcoming event, calendar, announcements, prayer, giving and visitor welcome.
- Phone preview: responsive layout and expandable navigation.
- Staff demo: directory, family links, home cells, birthdays and follow-up.
- Design & brief: feature requirements and outstanding decisions.

The source brief is in `brief-extracted.txt`. Generated images are illustrative, not photographs of MCC members; see `mcc-mockup/assets/asset-notes.txt`.

## Useful review journeys

1. Open the mobile menu and move through all congregation screens.
2. Open the upcoming event and compare it with the calendar.
3. Submit a fictional prayer request anonymously or request follow-up.
4. Submit a fictional visitor form with a family member; inspect it in the staff inbox.
5. Find Anna Williams and open her specific home cell through the leader link.
6. Archive and restore a fictional person; browse birthdays by month.
7. Compose an announcement, attach a picture, preview and publish to the demo feed.

## Development

Node.js is needed for the optional local preview and validation scripts. The prototype uses plain HTML, CSS and JavaScript, with no external dependencies.

```sh
npm start
npm test
npm run build
```

The build copies only the review app and requirements into `dist/`. It excludes earlier concepts, helper scripts and the original reference JPEG. A live preview still has no authentication or persistent backend.

## Next phase

Review the congregation design, then develop the staff side. Agree individual access roles, children’s record visibility, pastoral recipients and data retention before connecting real records. Production work also includes a database, Google Calendar integration, mobile notifications, visitor QR, an approved giving destination, backups and a tested restore process.

Ownership and final branding must be confirmed by MCC. No open-source licence has been selected.
