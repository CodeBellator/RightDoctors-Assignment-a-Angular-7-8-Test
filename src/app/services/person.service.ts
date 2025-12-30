import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { Person } from '../models/person.model';

@Injectable({
    providedIn: 'root'
})
export class PersonService {
    // Simulating a backend database with an in-memory array
    private MOCK_DATA: Person[] = [
        { id: 1, fullName: 'Aarav Patel', age: 30, email: 'aarav.patel@example.com', address: '12 MG Road, Mumbai' },
        { id: 2, fullName: 'Diya Sharma', age: 25, email: 'diya.sharma@example.com', address: '45 Park Street, Kolkata' },
        { id: 3, fullName: 'Arjun Singh', age: 40, email: 'arjun.singh@example.com', address: '88 Locality, Delhi' }
    ];

    private peopleSubject = new BehaviorSubject<Person[]>(this.MOCK_DATA);

    constructor() { }

    // GET /people
    getPeople(): Observable<Person[]> {
        return this.peopleSubject.asObservable();
    }

    // GET /people/:id
    getPerson(id: number): Observable<Person | undefined> {
        return this.getPeople().pipe(
            map(people => people.find(p => p.id === id))
        );
    }

    // POST /people
    addPerson(person: Omit<Person, 'id'>): Observable<Person> {
        const newPerson = {
            ...person,
            id: this.generateId()
        };
        const currentPeople = this.peopleSubject.value;
        this.peopleSubject.next([...currentPeople, newPerson]);
        return of(newPerson);
    }

    // PUT /people/:id
    updatePerson(id: number, updatedData: Partial<Person>): Observable<Person> {
        return new Observable(observer => {
            const currentPeople = this.peopleSubject.value;
            const index = currentPeople.findIndex(p => p.id === id);

            if (index === -1) {
                observer.error('Person not found');
                return;
            }

            const updatedPerson = { ...currentPeople[index], ...updatedData };
            const updatedList = [...currentPeople];
            updatedList[index] = updatedPerson;

            this.peopleSubject.next(updatedList);
            observer.next(updatedPerson);
            observer.complete();
        });
    }

    // DELETE /people/:id
    deletePerson(id: number): Observable<void> {
        const currentPeople = this.peopleSubject.value;
        const filteredPeople = currentPeople.filter(p => p.id !== id);
        this.peopleSubject.next(filteredPeople);
        return of(void 0);
    }

    private generateId(): number {
        const currentPeople = this.peopleSubject.value;
        return currentPeople.length > 0 ? Math.max(...currentPeople.map(p => p.id)) + 1 : 1;
    }
}
