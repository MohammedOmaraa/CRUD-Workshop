import { Component, computed, inject, PLATFORM_ID, signal } from '@angular/core';
import { Note } from '../../service/note';
import { isPlatformBrowser } from '@angular/common';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { FilterNotePipe } from '../../pipes/filter-note-pipe';
import { INote } from '../../interface/note';

@Component({
  selector: 'app-home',
  imports: [ReactiveFormsModule, FilterNotePipe, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected noteService = inject(Note);
  protected PLATFORM = inject(PLATFORM_ID);
  userNote = computed(() => this.noteService.userNotes() as INote[]);
  userSearch = '';
  updateNoteId: string = '';

  addNoteForm: FormGroup = new FormGroup({
    title: new FormControl(null),
    content: new FormControl(null),
  });

  updateNoteForm: FormGroup = new FormGroup({
    title: new FormControl(null),
    content: new FormControl(null),
  });

  ngOnInit(): void {
    if (isPlatformBrowser(this.PLATFORM)) {
      this.noteService.loadUserNotes();
    }
  }

  onAddNote() {
    this.noteService.addNote(this.addNoteForm.value);
    this.noteService.loadUserNotes();
    this.addNoteForm.reset();
  }

  onDeleteNote(id: string) {
    this.noteService.deleteNote(id);
    this.noteService.loadUserNotes();
  }

  showUpdatanleNote(note: INote) {
    this.updateNoteId = note._id;
    this.updateNoteForm.patchValue(note);
  }

  onUpdateNote() {
    console.log('Update Note.....');
    this.noteService.updateNote(this.updateNoteId, this.updateNoteForm.value);
    this.noteService.loadUserNotes();
  }

  arr = signal<INote[]>([
    {
      _id: '695802b50a7457e8697ef98d',
      title: 'Rev 5',
      content: 'Signal',
      createdBy: '6958025c0a7457e8697ef987',
      createdAt: '2026-01-02T17:39:01.769Z',
      updatedAt: '2026-01-02T17:39:01.769Z',
      __v: 0,
    },
    {
      _id: '695802d80a7457e8697ef992',
      title: 'Test',
      content: 'Test',
      createdBy: '6958025c0a7457e8697ef987',
      createdAt: '2026-01-02T17:39:36.791Z',
      updatedAt: '2026-01-02T17:39:36.791Z',
      __v: 0,
    },
    {
      _id: '69581675451d6c33e5b73b28',
      title: 'tmm',
      content: 'Signal',
      createdBy: '6958025c0a7457e8697ef987',
      createdAt: '2026-01-02T19:03:17.454Z',
      updatedAt: '2026-01-02T19:03:17.454Z',
      __v: 0,
    },
    {
      _id: '69581683451d6c33e5b73b2b',
      title: 'task 1',
      content: 'Signal',
      createdBy: '6958025c0a7457e8697ef987',
      createdAt: '2026-01-02T19:03:31.086Z',
      updatedAt: '2026-01-02T19:03:31.086Z',
      __v: 0,
    },
    {
      _id: '6958168a451d6c33e5b73b2e',
      title: 'task 2',
      content: 'Test',
      createdBy: '6958025c0a7457e8697ef987',
      createdAt: '2026-01-02T19:03:38.111Z',
      updatedAt: '2026-01-02T19:03:38.111Z',
      __v: 0,
    },
  ]);

  signalArr = computed(() => this.arr().slice(0, 2));

  testArr = computed(() => this.arr().filter((note) => note.content == 'Test'));
}
