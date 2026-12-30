# FSD Experiments 1 to 9

| No. | Topic | Run (inside the experiment folder) |
|---|---|---|
| 1 | EventEmitter, DOM simulation, event loop | `node EventEmitter.js (also domSimulation.js, eventLoop.js)` |
| 2 | File and folder CRUD with fs | `node sync.js` |
| 3 | Basic HTTP server (port 3002) | `node http_server.js` |
| 4 | GraphQL API (port 4000) | `node graphql.js` |
| 5 | GET, POST, PUT, DELETE routes (port 3000) | `node experiment5.js` |
| 6 | Express server with HTML pages (port 3000) | `node server.js` |
| 7 | MongoDB studentDB (port 5000) | `node studentApp.js` |
| 8 | Insert, find, update, delete in MongoDB | `mongosh queries.js` |
| 9 | REST API (port 5000) | `node restapi.js` |

## Setup

Run `npm install` once in the root folder. Experiments 7 and 8 need MongoDB running on localhost:27017.

Before running Experiment 2 again, delete the `Sample Folder` directory it created.
