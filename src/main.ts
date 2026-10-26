import {  isDevMode} from "@angular/core";


import { AuthInterceptorProvider } from "./app/auth/interceptors/auth.interceptor";
import { provideHttpClient, withXhr, withInterceptorsFromDi } from "@angular/common/http";
import {  bootstrapApplication } from "@angular/platform-browser";
import {provideToastr} from "@relynn/ngx-toastr";
import {provideServiceWorker} from "@angular/service-worker";
import { AppComponent } from "./app/app.component";
import {provideRouter} from "@angular/router";
import { routes } from "./app/app-routing.module";

bootstrapApplication(AppComponent, {
    providers: [
      provideRouter(routes),
      provideToastr(),
      provideServiceWorker(
        'ngsw-worker.js', {
          enabled: !isDevMode(),
          registrationStrategy: 'registerWhenStable:30000',
        }),
        AuthInterceptorProvider,
        provideHttpClient(withXhr(), withInterceptorsFromDi()),
    ]
})
  .catch(err => console.error(err));
