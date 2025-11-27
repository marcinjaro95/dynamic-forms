import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {DynamicOption} from '../models/dynamic-form';
import {map, Observable} from 'rxjs';

@Injectable({ providedIn: 'root' })
export class OptionsLoader {
  constructor(private http: HttpClient) {}

  loadOptions(url: string): Observable<DynamicOption[]> {
    return this.http.get<any[]>(url).pipe(
      map(items =>
        items.map(i => ({
          value: i.value ?? i.id,
          label: i.label ?? i.name ?? String(i.value ?? i.id)
        }))
      )
    );
  }
}
