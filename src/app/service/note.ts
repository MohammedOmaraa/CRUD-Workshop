import { HttpClient, HttpContext } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { env } from '../env/Env';
import { INote } from '../interface/note';
import { addToken } from '../interceptor/HttpContextToken';

@Injectable({
  providedIn: 'root',
})
export class Note {
  private http = inject(HttpClient);

  env = env;

  userNotes = signal<null | INote[]>(null);

  loadUserNotes() {
    this.http
      .get(`${env.baseUrl}/notes`, { context: new HttpContext().set(addToken, true) })
      .subscribe((res: any) => {
        console.log(res.notes);
        this.userNotes.set(res.notes);
      });
  }

  addNote(data: any) {
    this.http
      .post(`${env.baseUrl}/notes`, data, { context: new HttpContext().set(addToken, true) })
      .subscribe((res: any) => {
        console.log('Note Added Successfully');
      });
  }

  deleteNote(id: any) {
    this.http
      .delete(`${env.baseUrl}/notes/${id}`, { context: new HttpContext().set(addToken, true) })
      .subscribe((res: any) => {
        console.log('Note Deleted Successfully');
      });
  }

  updateNote(id: string, data: any) {
    this.http
      .put(`${env.baseUrl}/notes/${id}`, data, { context: new HttpContext().set(addToken, true) })
      .subscribe((res: any) => {
        console.log('Note Updated Successfully');
      });
  }
}
