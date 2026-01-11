import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { Router, RouterModule } from "@angular/router";
import { NotesService } from "../../../core/services/notes.service";
import { Note } from "../model/notes.model";
import { MatButtonModule } from "@angular/material/button";

@Component({
    standalone: true,
    selector: 'app-notes-list',
    imports: [CommonModule, RouterModule, MatButtonModule],
        // MatTableModule, MatPaginatorModule, MatSortModule],
    templateUrl: './notes-list.component.html',
    styleUrls: ['./notes-list.component.scss']
})

export class NotesListComponent {
    notes: Note[] = [];
    loading = false;
    error : string | null = null;

    constructor(
        private notesService: NotesService,
        private router: Router
    ) {}

    ngOnInit() {
        this.getAllNotes();
    }

    getAllNotes() {
        this.loading = true;
        this.error = null;
        this.notesService.getAllNotes().subscribe((data: Note[]) => {
            this.notes = data;
            //this.loading = false;
            console.log('Fetched notes:', this.notes);
        },
        error => {
            this.error = 'Failed to load notes.';
            //this.loading = false;
        }
        
    );
    this.loading = false;
    }

    onEdit(note: Note) {
        this.router.navigate(['/notes/edit', note.id]);
    }

    onDelete(id: number) {
        this.notesService.deleteNote(id).subscribe(() => {
            this.notes = this.notes.filter(note => note.id !== id);
        },
        error => {
            this.error = 'Failed to delete note.';
            console.error('Delete error:', error);
        });
    }

    onAdd(): void {
    this.router.navigate(['/notes/create']);
  }
}