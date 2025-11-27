import {ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormGroup, ReactiveFormsModule} from '@angular/forms';
import {DynamicFormConfig} from '../../models/dynamic-form';
import {DynamicFormBuilder} from '../../services/dynamic-form-builder';
import {DynamicField} from '../dynamic-field/dynamic-field';

@Component({
  selector: 'app-dynamic-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DynamicField],
  templateUrl: './dynamic-form.html',
  styleUrls: ['./dynamic-form.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DynamicForm implements OnChanges {
  @Input() config!: DynamicFormConfig;
  @Output() submitted = new EventEmitter<any>();

  form!: FormGroup;

  constructor(private formBuilder: DynamicFormBuilder) {}

  ngOnChanges(changes: SimpleChanges): void {
    if ('config' in changes && this.config) {
      this.form = this.formBuilder.buildForm(this.config);
    }
  }

  onSubmit() {
    if (!this.form) return;
    if (this.form.valid) {
      this.submitted.emit(this.form.value);
    } else {
      this.form.markAllAsTouched();
    }
  }
}
