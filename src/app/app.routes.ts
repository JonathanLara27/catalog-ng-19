import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'catalog',
        loadComponent: () => import('./features/catalog/catalog.component')
    },
    {
        path: 'product/:id',
        loadComponent: () => import('./features/product-detail/product-detail.component')
    },
    {
        path: '**',
        redirectTo: 'catalog'
    }
];
