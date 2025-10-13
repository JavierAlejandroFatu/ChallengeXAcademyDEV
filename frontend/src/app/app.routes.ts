import { Routes } from '@angular/router';
import { LandingPage } from './views/landing-page/landing-page';
import { Players } from './views/players/players';
import { Stats } from './views/stats/stats';

export const routes: Routes = [
    {
        path: '',
        component: LandingPage
    },
    {
        path: 'players',
        component: Players
    },
    {
        path: 'stats',
        component: Stats
    }
];
