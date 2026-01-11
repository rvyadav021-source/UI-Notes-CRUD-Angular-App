import { Routes } from '@angular/router';
import { NotesListComponent } from './features/Notes/notes-list/notes-list.component';
import { NotesFormComponent } from './features/Notes/notes-form/notes-form.component';

export const routes: Routes = [
    // {
    //     path: 'notes',
    //     loadChildren: () => import('./features/Notes/notes-list/notes-list.component').then(m => m.NotesListComponent)
    // },
    {
        path: 'notes',
        component: NotesListComponent
    },
    {
        path: 'notes/create',
        component: NotesFormComponent
    },
    {
        path: 'notes/edit/:id',
        // component: NotesFormComponent,
        loadComponent: () => import('./features/Notes/notes-form/notes-form.component').then(m => m.NotesFormComponent)
    },
    {
        path: '',
        redirectTo: 'notes',
        pathMatch: 'full'
    }
];
