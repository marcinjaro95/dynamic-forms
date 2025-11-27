import {Injectable} from '@angular/core';
import {AbstractControl, AsyncValidatorFn, ValidationErrors, ValidatorFn, Validators} from '@angular/forms';
import {Observable, of} from 'rxjs';

type ValidatorId = string;

@Injectable({ providedIn: 'root' })
export class ValidatorsRegistry {
  private syncMap = new Map<string, (arg?: string) => ValidatorFn>();
  private asyncMap = new Map<string, (arg?: string) => AsyncValidatorFn>();

  constructor() {
    this.syncMap.set('required', () => Validators.required);
    this.syncMap.set('email', () => Validators.email);
    this.syncMap.set('minLength', (arg?: string) => Validators.minLength(Number(arg ?? 0)));

    this.asyncMap.set('forbiddenName', (arg?: string) => {
      return (control: AbstractControl): Observable<ValidationErrors | null> => {
        if (!control.value) return of(null);
        const forbidden = (arg ?? '').toLowerCase();
        const val = String(control.value).toLowerCase();
        return of(val === forbidden ? { forbiddenName: { value: control.value } } : null);
      };
    });
  }

  getSyncValidators(ids: ValidatorId[] = []): ValidatorFn[] {
    return ids
      .map(id => this.parse(id))
      .map(({ name, arg }) => this.syncMap.get(name)?.(arg))
      .filter((fn): fn is ValidatorFn => !!fn);
  }

  getAsyncValidators(ids: ValidatorId[] = []): AsyncValidatorFn[] {
    return ids
      .map(id => this.parse(id))
      .map(({ name, arg }) => this.asyncMap.get(name)?.(arg))
      .filter((fn): fn is AsyncValidatorFn => !!fn);
  }

  private parse(raw: string): { name: string; arg?: string } {
    const [name, arg] = raw.split(':');
    return { name, arg };
  }
}
