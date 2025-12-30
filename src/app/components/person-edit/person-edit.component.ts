import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PersonService } from '../../services/person.service';

@Component({
    selector: 'app-person-edit',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule],
    template: `
    <div class="container">
      <div class="card p-4">
        <h2>{{ isEditMode ? 'Edit Person' : 'Add Person' }}</h2>
        
        <form [formGroup]="personForm" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Full Name</label>
            <input type="text" formControlName="fullName" class="form-control" [class.is-invalid]="f['fullName'].invalid && f['fullName'].touched">
            <div *ngIf="f['fullName'].invalid && f['fullName'].touched" class="invalid-feedback">Name is required</div>
          </div>

          <div class="form-group">
            <label>Age</label>
            <input type="number" formControlName="age" class="form-control" [class.is-invalid]="f['age'].invalid && f['age'].touched">
            <div *ngIf="f['age'].invalid && f['age'].touched" class="invalid-feedback">Age is required</div>
          </div>

          <div class="form-group">
            <label>Email</label>
            <input type="email" formControlName="email" class="form-control" [class.is-invalid]="f['email'].invalid && f['email'].touched">
            <div *ngIf="f['email'].invalid && f['email'].touched" class="invalid-feedback">Valid email is required</div>
          </div>

          <div class="form-group">
            <label>Address (Optional)</label>
            <textarea formControlName="address" class="form-control"></textarea>
          </div>

          <div class="actions">
            <button type="submit" class="btn btn-primary" [disabled]="personForm.invalid || isSubmitting">
              {{ isSubmitting ? 'Saving...' : 'Save' }}
            </button>
            <a routerLink="/" class="btn btn-link">Cancel</a>
          </div>
        </form>
      </div>
    </div>
  `,
    styles: [`
    .container { max-width: 600px; margin: 2rem auto; padding: 0 1rem; }
    .card { background: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); padding: 2rem; }
    .p-4 { padding: 2rem; }
    .form-group { margin-bottom: 1.5rem; }
    label { display: block; margin-bottom: 0.5rem; font-weight: 500; }
    .form-control { width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: 4px; box-sizing: border-box; }
    .form-control:focus { border-color: #007bff; outline: none; }
    .actions { display: flex; align-items: center; gap: 1rem; margin-top: 2rem; }
    .btn { padding: 0.75rem 1.5rem; border: none; border-radius: 4px; cursor: pointer; font-size: 1rem; }
    .btn-primary { background-color: #007bff; color: white; }
    .btn-primary:disabled { background-color: #ccc; }
    .btn-link { background: none; color: #666; text-decoration: none; }
    .invalid-feedback { color: #dc3545; font-size: 0.875rem; margin-top: 0.25rem; }
    .is-invalid { border-color: #dc3545; }
  `]
})
export class PersonEditComponent implements OnInit {
    personForm: FormGroup;
    isEditMode = false;
    personId: number | null = null;
    isSubmitting = false;

    constructor(
        private fb: FormBuilder,
        private route: ActivatedRoute,
        private router: Router,
        private personService: PersonService
    ) {
        this.personForm = this.fb.group({
            fullName: ['', Validators.required],
            age: ['', [Validators.required, Validators.min(0)]],
            email: ['', [Validators.required, Validators.email]],
            address: ['']
        });
    }

    get f() { return this.personForm.controls; }

    ngOnInit() {
        this.route.paramMap.subscribe(params => {
            const id = params.get('id');
            if (id) {
                this.isEditMode = true;
                this.personId = +id;
                this.loadPerson(this.personId);
            }
        });
    }

    loadPerson(id: number) {
        this.personService.getPerson(id).subscribe(person => {
            if (person) {
                this.personForm.patchValue(person);
            } else {
                this.router.navigate(['/']);
            }
        });
    }

    onSubmit() {
        if (this.personForm.invalid) return;

        this.isSubmitting = true;
        const formData = this.personForm.value;

        if (this.isEditMode && this.personId) {
            this.personService.updatePerson(this.personId, formData).subscribe({
                next: () => this.router.navigate(['/']),
                error: () => this.isSubmitting = false
            });
        } else {
            this.personService.addPerson(formData).subscribe({
                next: () => this.router.navigate(['/']),
                error: () => this.isSubmitting = false
            });
        }
    }
}
