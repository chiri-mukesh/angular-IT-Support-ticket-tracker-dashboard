# Angular IT Support Ticket Tracker

An Angular 18 standalone-component demo for an IT / production support portfolio.

## Requirements
- Node.js 20.11+ (Node 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm start
```
Open http://localhost:4200/ if the browser does not open automatically.

## Build
```bash
npm run build
```

## Features
- Create tickets with title, application and priority
- Change ticket status: Open, In Progress, Resolved
- Search and filter tickets
- Dashboard counts
- Delete tickets and restore sample data
- Browser localStorage persistence

## Folder structure
- `src/app/app.component.ts`: state and ticket logic
- `src/app/app.component.html`: dashboard UI
- `src/styles.css`: responsive styling
- `src/main.ts`: Angular bootstrap
- `angular.json`: Angular CLI configuration

## Important
This is a front-end learning/demo project. No server, database, multi-user access, authentication or SLA enforcement is included. Sample incidents are fictional.
