# Angular Coding Assignment - Part (a)
**Submitted by:** Apurv Kumar

This is a Single Page Application (SPA) designed for the **RightDoctors** placement task. It manages a list of people with capabilities to Add, Edit, and Delete records.

## Features
- List all people
- Add a new person
- Edit existing person details
- Delete a person

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the application:
   ```bash
   npm start
   ```
   Navigate to `http://localhost:4200/`.

## Architecture
- **PersonService**: Manages the state and data operations (currently using in-memory mock data).
- **PersonListComponent**: Displays the grid of people.
- **PersonEditComponent**: Handles both creation and editing of records using Reactive Forms.

## Requirements
- Angular 19 (CLI generated)
- Node.js
