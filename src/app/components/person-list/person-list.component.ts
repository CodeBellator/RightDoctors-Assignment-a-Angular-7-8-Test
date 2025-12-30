import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PersonService } from '../../services/person.service';
import { Person } from '../../models/person.model';

@Component({
    selector: 'app-person-list',
    standalone: true,
    imports: [CommonModule, RouterModule],
    template: `
    <div class="container">
      <div class="header">
        <h2>People List</h2>
        <a routerLink="/add" class="btn btn-primary">Add Person</a>
      </div>

      <div class="card">
        <table class="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let person of people">
              <td>{{ person.fullName }}</td>
              <td>{{ person.age }}</td>
              <td>{{ person.email }}</td>
              <td class="actions">
                <a [routerLink]="['/edit', person.id]" class="btn btn-sm btn-outline">Edit</a>
                <button (click)="deletePerson(person.id)" class="btn btn-sm btn-danger">Delete</button>
              </td>
            </tr>
            <tr *ngIf="people.length === 0">
              <td colspan="4" class="text-center">No people found.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
    styles: [`
    .container { max-width: 800px; margin: 2rem auto; padding: 0 1rem; }
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    .card { background: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); overflow: hidden; }
    .table { width: 100%; border-collapse: collapse; }
    .table th, .table td { padding: 1rem; text-align: left; border-bottom: 1px solid #eee; }
    .table th { background-color: #f8f9fa; font-weight: 600; }
    .actions { display: flex; gap: 0.5rem; }
    .btn { padding: 0.5rem 1rem; border: none; border-radius: 4px; cursor: pointer; text-decoration: none; font-size: 0.9rem; }
    .btn-primary { background-color: #007bff; color: white; }
    .btn-danger { background-color: #dc3545; color: white; }
    .btn-outline { border: 1px solid #6c757d; color: #6c757d; background: transparent; }
    .text-center { text-align: center; color: #666; }
  `]
})
export class PersonListComponent implements OnInit {
    people: Person[] = [];

    constructor(private personService: PersonService) { }

    ngOnInit() {
        this.loadPeople();
    }

    loadPeople() {
        this.personService.getPeople().subscribe(data => {
            this.people = data;
        });
    }

    deletePerson(id: number) {
        if (confirm('Are you sure you want to delete this person?')) {
            this.personService.deletePerson(id).subscribe(() => {
                this.loadPeople(); // specific refresh trigger might not be needed if subscription is live, but good for safety
            });
        }
    }
}
