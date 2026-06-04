import { APP_INITIALIZER, ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { firstValueFrom } from 'rxjs';

import { routes } from './app.routes';
import { StudentService } from './core/services/student.service';

function preloadStudents(studentService: StudentService): () => Promise<void> {
  return () =>
    firstValueFrom(studentService.getAll())
      .then(() => void 0)
      .catch(() => void 0);
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    provideRouter(routes),
    providePrimeNG({
      theme: {
        preset: Aura,
        options: {
          prefix: 'p',
          darkModeSelector: 'system',
          cssLayer: false,
        },
      },
    }),
    {
      provide: APP_INITIALIZER,
      useFactory: preloadStudents,
      deps: [StudentService],
      multi: true,
    },
  ],
};
