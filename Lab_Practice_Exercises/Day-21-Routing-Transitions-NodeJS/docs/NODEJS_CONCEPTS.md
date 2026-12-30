# Exercise 5: Core Node.js Concepts

| Concept | Description | Example in This Lab |
| :--- | :--- | :--- |
| **Node Modules** | Reusable JavaScript files/packages imported via `require()` (CommonJS) or `import` (ESM). Includes built-in (`http`, `fs`, `path`) and custom modules. | `nodejs-exercises/modules/studentHelper.js` |
| **npm** | Node Package Manager used to manage dependencies, versions, and scripts defined in `package.json`. | `npm run start:json-api` |
| **Buffers** | Fixed-size chunks of raw binary memory used by Node.js to handle binary data (files, TCP streams, images) outside V8's string heap. | `Buffer.from('...', 'utf-8')` in `node-core-concepts.js` |
| **Streams** | Event-driven interfaces (`Readable`, `Writable`, `Duplex`, `Transform`) for processing data piece by piece without loading entire files into RAM. | `fs.createReadStream(...).pipe(fs.createWriteStream(...))` |
| **File System (`fs`)** | Built-in module providing synchronous and asynchronous APIs for reading, writing, watching, and managing files and directories. | `fs.writeFileSync` & `fs.readFileSync` in `node-core-concepts.js` |
