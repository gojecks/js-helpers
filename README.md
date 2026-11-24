# js.helpers

Small dependency-free helpers shared by the jeli packages (published as `@jeli/helpers`; jeli projects usually alias it
to this folder in `jeli.json`).

```js
import { isarray, isobject, moveItemInArray } from '@jeli/helpers';
import { hashcode, serialize, unserialize } from '@jeli/helpers/utils';
```

- `index.js` — type checks (`isarray`, `isobject`, `isstring`, `isempty`, `isequal`, …) and array helpers
  (`inarray`, `addToArray`, `removeFromArray`, `moveItemInArray`).
- `utils.js` — `base64`, `cookie`, `copy`/`copyfrom`/`extend`, `hashcode`, `makeuid`, `serialize`/`unserialize`,
  case conversion (`camelcase`, `pascalCase`, `kebabCase`), `sizetounit` and others.

`unserialize('a=two%20words&n=3')` returns `{ a: 'two words', n: 3 }`: keys and values are URL-decoded, then values
are JSON-parsed when they can be (a malformed `%` escape is kept as written). The jeli router uses it to read query
strings.
