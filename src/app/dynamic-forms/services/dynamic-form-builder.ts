import {Injectable} from '@angular/core';
import {AbstractControl, FormControl, FormGroup} from '@angular/forms';
import {DynamicFieldConfig, DynamicFormConfig} from '../models/dynamic-form';
import {ValidatorsRegistry} from './validators-registry';

@Injectable({ providedIn: 'root' })
export class DynamicFormBuilder {

  constructor(private validatorsRegistry: ValidatorsRegistry) {}

  buildForm(config: DynamicFormConfig): FormGroup {
    const group: Record<string, AbstractControl> = {};

    config.fields.forEach((field: DynamicFieldConfig) => {
      const syncFns = this.validatorsRegistry.getSyncValidators(field.validators);
      const asyncFns = this.validatorsRegistry.getAsyncValidators(field.asyncValidators);

      group[field.name] = new FormControl(
        {
          value: field.defaultValue ?? null,
          disabled: !!field.disabled
        },
        syncFns,
        asyncFns
      );
    });

    return new FormGroup(group);
  }
}
