import { Routes } from '@angular/router';
import { LandingPage } from './views/landing-page/landing-page';
import { Players } from './views/players/players';
import { Stats } from './views/stats/stats';
import { SignUp } from './views/sign-up/sign-up';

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
    },
    {
        path: 'sign-up',
        component: SignUp 
    }
];
