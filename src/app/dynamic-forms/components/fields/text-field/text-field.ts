import {ChangeDetectionStrategy, Component, Input} from '@angular/core';

import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {DynamicFieldConfig} from '../../../models/dynamic-form';

@Component({
  selector: 'app-text-field',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './text-field.html',
  styleUrls: ['./text-field.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextField {
  @Input() config!: DynamicFieldConfig;
  @Input() form!: FormGroup;
  @Input() control!: FormControl;
}
