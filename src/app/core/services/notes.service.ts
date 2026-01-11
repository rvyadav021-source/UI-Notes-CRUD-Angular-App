import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Note } from "../../features/Notes/model/notes.model";
import { environment } from "../../../environment";

@Injectable({
    providedIn: 'root'
})

export class NotesService {
    private apiUrl = `${environment.apiUrl}`;
    
    constructor (private http: HttpClient ) { }

    getAllNotes(): Observable<Note[]> {
        return this.http.get<Note[]>(`${this.apiUrl}/notes`);
    }   

    getNoteById(id: number): Observable<Note> {
        return this.http.get<Note>(`${this.apiUrl}/notes/${id}`)
    }

    deleteNote(id: number): Observable<boolean> {
        return this.http.delete<boolean>(`${this.apiUrl}/notes/${id}`);
    }

    createNote(note: Note): Observable<Note> {
        return this.http.post<Note>(`${this.apiUrl}/notes`, note);
    }

    updateNote(id: number, note: Note): Observable<Note> {
        return this.http.put<Note>(`${this.apiUrl}/notes/${id}`, note);
    }

}