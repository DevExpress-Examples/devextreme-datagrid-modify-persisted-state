import { bootstrapApplication } from "@angular/platform-browser";
import { AppComponent } from "./app/app.component";
import config from 'devextreme/core/config';
import { licenseKey } from './devextreme-license';

config({ licenseKey });

bootstrapApplication(AppComponent).catch((err) => console.error(err));
