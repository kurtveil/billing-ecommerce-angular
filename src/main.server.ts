// src/main.server.ts (Después del cambio)

import { bootstrapApplication, BootstrapContext } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server';

// Asegúrate de importar BootstrapContext si no está ya disponible.
// Si usas Angular 18+, probablemente ya esté importado.

const bootstrap = (context: BootstrapContext) => bootstrapApplication(AppComponent, config, context);

export default bootstrap;
