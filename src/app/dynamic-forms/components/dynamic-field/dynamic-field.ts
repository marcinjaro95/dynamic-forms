import {ChangeDetectionStrategy, Component, Input} from '@angular/core';

import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {DynamicFieldConfig} from '../../models/dynamic-form';
import {TextField} from '../fields/text-field/text-field';
import {SelectField} from '../fields/select-field/select-field';

@Component({
  selector: 'app-dynamic-field',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    TextField,
    SelectField
],
  templateUrl: './dynamic-field.html',
  styleUrls: ['./dynamic-field.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DynamicField {
  @Input() config!: DynamicFieldConfig;
  @Input() form!: FormGroup;

  get control(): FormControl {
    return this.form.get(this.config.name) as FormControl;
  }
}
