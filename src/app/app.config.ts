import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';

// This file contains global application configuration.
// Think of it as:

// Application Settings

// Examples:

// Routing
// HTTP Client
// Error Handling
// Animations
// State Management

export const appConfig: ApplicationConfig = {
  providers: [
    //Registers global error handlers.
    //Angular can catch and log it globally.
    provideBrowserGlobalErrorListeners(),
    //Registers all routes in Angular.
    provideRouter(routes)
  ]
};
