import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import {provideHttpClient} from '@angular/common/http'; // this import is not availabel<< this red line should be green first then provideHpttClientM
import { routes } from './app.routes';

// it should be through that import but is not showing up in your machine ??

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
  ]
};
// sure
// but lets not make this and habit as they will flag
// if you do not know basic imports these are very basic so google it 
// and try to have a genral sense
//  on where it can be
// well it should come by defyalt
// now its good
// did you create the project manully?
// any ways continuie