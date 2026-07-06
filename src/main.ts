import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// This is the actual entry point of the Angular application.
// When Angular starts:

// index.html
//      ↓
// main.ts

// Angular executes this file first.

    // Start Angular
    // Use App component as root component
    // Use appConfig for configuration
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
