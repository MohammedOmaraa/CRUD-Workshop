import { Pipe, PipeTransform } from '@angular/core';
import { INote } from '../interface/note';

@Pipe({
  name: 'filterNote',
})
export class FilterNotePipe implements PipeTransform {
  transform(notes: INote[], searckKey: string): INote[] {
    if (notes== null) {
     return [] 
    }
    return notes.filter(
      (note) =>
        note.content.toLocaleLowerCase().includes(searckKey.toLowerCase()) ||
        note.title.toLocaleLowerCase().includes(searckKey.toLowerCase())
    );
  }
}
