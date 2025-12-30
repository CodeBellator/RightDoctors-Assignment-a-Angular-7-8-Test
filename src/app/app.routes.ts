import { Routes } from '@angular/router';
import { PersonListComponent } from './components/person-list/person-list.component';
import { PersonEditComponent } from './components/person-edit/person-edit.component';

export const routes: Routes = [
    { path: '', component: PersonListComponent },
    { path: 'add', component: PersonEditComponent },
    { path: 'edit/:id', component: PersonEditComponent },
    { path: '**', redirectTo: '' }
];
