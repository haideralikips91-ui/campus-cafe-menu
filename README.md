# Campus Corner Cafe

A small Expo Router menu app for CSI-513 Mobile Application Development Assignment 1.

## Run the app

1. Install Node.js (18 or newer) and Expo Go on your phone, or use an emulator.
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npx expo start`.
5. Scan the QR code with Expo Go, or open the app in an emulator.

## Assignment checklist

- Q1: The menu array has five objects with `id`, `name`, and `price`. The heading uses `menuItems.length`; `ListEmptyComponent` displays **No items found**.
- Q2: `components/MenuCard.js` receives `name`, `price`, `details`, and `onPress`. Missing details display **No details yet**.
- Q3: Tapping a card adds one item and its price to the order. **Clear Order** resets both values.
- All styles use `StyleSheet.create`. Button handler names begin with `handle`.

## Capture the required screenshots

1. Normal menu: run the app with all five entries.
2. Empty menu: temporarily change `const menuItems = [...]` in `app/index.js` to `const menuItems = [];`, save and capture the screen. Restore the five entries afterwards.
3. Order: tap two menu cards and capture the updated item count and total.
4. Cleared order: press **Clear Order** and capture Items: 0 and Total: Rs. 0.

Do not leave the array empty in your final submitted code.

## Suggested commit sequence

Commit after completing each question, as requested:

- `Q1: show cafe menu with FlatList`
- `Q2: add reusable MenuCard component`
- `Q3: add order total and clear order`

For the final repository, include the finished code and screenshots requested by your instructor.

## Part B — database documentation links

- AsyncStorage: https://react-native-async-storage.github.io/async-storage/
- SQLite (Expo): https://docs.expo.dev/versions/latest/sdk/sqlite/
- Supabase Database: https://supabase.com/docs/guides/database/overview
- Firebase Cloud Firestore: https://firebase.google.com/docs/firestore

The database comparison table and cafe data-choice answers should be included in your assignment write-up or a separate document.


## Part B — Where the cafe should keep its data

### Q4. Database comparison

| Feature | AsyncStorage<br/>[Docs](https://react-native-async-storage.github.io/async-storage/) | Expo SQLite<br/>[Docs](https://docs.expo.dev/versions/latest/sdk/sqlite/) | Supabase<br/>[Docs](https://supabase.com/docs/guides/database/overview) | Cloud Firestore<br/>[Docs](https://firebase.google.com/docs/firestore) |
|---|---|---|---|---|
| Storage structure | Key-value strings | Relational tables, SQL | Relational tables, SQL | Document-based NoSQL |
| Best data type | Small flexible settings | Structured relational records | Structured relational records | Flexible document data |
| Offline support | Available on device | Available on device | Requires network by default | Offline cache on supported clients |
| Ideal use case | Preferences and small local data | Local structured app data | Shared app data and queries | Realtime shared app data |
| Scalability | Limited to device storage | Limited to device storage | Managed cloud scaling | Managed cloud scaling |

### Q5. Cafe data choices

| Data | Chosen database | Reason |
|---|---|---|
| Menu and daily prices | Supabase | SQL tables suit structured menu records; staff can update shared data. |
| Student favourites | AsyncStorage | Small personal data stays on the phone. |
| Cart before checkout | SQLite | Local structured data remains available without internet. |
| Confirmed orders | Supabase | Cloud SQL lets cafe staff access shared orders. |
| Student login session | AsyncStorage | Stores small session-related values locally; use secure storage for sensitive tokens in a production app. |

**If the internet is down:** favourites and the local cart still work. The menu can show the last locally saved copy only if the app has cached it; in this basic version, the menu is in the code and remains visible. New confirmed orders cannot reach Supabase, and login/session validation that needs the server may not work.

**One change for better offline operation:** cache the menu in SQLite and read it when offline, refreshing it from Supabase when internet returns. This means the menu and cart remain usable during the outage. Confirmed orders still need a reliable sync queue before they can be guaranteed to reach staff; the current simple app does not implement that queue.
