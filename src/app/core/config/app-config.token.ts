import { Inject, InjectionToken } from "@angular/core";

export interface AppConfig {
    
    apiUrl: string;
    userFakeApi: boolean;
}


export const APP_CONFIG = 
new InjectionToken<AppConfig>('app.config');