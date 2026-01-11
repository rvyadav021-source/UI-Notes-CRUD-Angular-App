import { Component } from "@angular/core";
import { Form, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { NotesService } from "../../../core/services/notes.service";
import { ActivatedRoute, Router, RouterModule } from "@angular/router";
import { Note } from "../model/notes.model";
import { CommonModule } from "@angular/common";

@Component({
    standalone : true,
    selector: 'app-notes-form',
    imports: [CommonModule, ReactiveFormsModule, RouterModule],
    templateUrl: './notes-form.component.html',
    styleUrls: ['./notes-form.component.scss']
})

export class NotesFormComponent {
    form: FormGroup;
    isEditMode: boolean = false;
    noteId: number | null = null;
    priorities: string[] = ['low', 'medium', 'high'];
   
    constructor(
        private fb: FormBuilder,
        private service: NotesService,
        private route: ActivatedRoute,
        private router: Router
        
    ) {
        this.form = this.fb.group({
            title: ['', Validators.required],
            content: [''],
            priority: ['medium', Validators.required]
        });
    }

    ngOnInit() {
       //picking note id from url
        this.noteId = Number(this.route.snapshot.paramMap.get('id'));
        console.log('Note ID from route:', this.noteId);

        if(this.noteId) {
            this.isEditMode = true;
            this.service.getNoteById(this.noteId).subscribe((note: Note) => {
                console.log('Fetched note for editing:', note);
                this.form.patchValue({
                    title: note.title,
                    content: note.content,
                    priority: note.priority
                });
            })
        }
    }

    redirecttoNotesList() {
        this.router.navigate(['/notes']);
    }

    submit() {
        console.log('Form submitted with value:', this.form.value);
        const noteData: Note = this.form.value; 
        if(this.isEditMode && this.noteId) {
            //update note logic here
            console.log('Updating note:', this.noteId, noteData);
        } else {
            //create note logic here
            this.service.createNote(noteData).subscribe((createdNote: Note) => {
                console.log('Note created:', createdNote);
            });
        }
        this.redirecttoNotesList();
    }

}