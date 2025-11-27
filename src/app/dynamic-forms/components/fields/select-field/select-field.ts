import {ChangeDetectionStrategy, Component, Input, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {DynamicFieldConfig, DynamicOption} from '../../../models/dynamic-form';
import {Observable, of} from 'rxjs';
import {OptionsLoader} from '../../../services/options-loader';

@Component({
  selector: 'app-select-field',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './select-field.html',
  styleUrls: ['./select-field.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectField implements OnInit {
  @Input() config!: DynamicFieldConfig;
  @Input() form!: FormGroup;
  @Input() control!: FormControl;

  options$!: Observable<DynamicOption[]>;

  constructor(private optionsLoader: OptionsLoader) {}

  ngOnInit(): void {
    if (this.config.options) {
      this.options$ = of(this.config.options);
    } else if (this.config.optionsUrl) {
      this.options$ = this.optionsLoader.loadOptions(this.config.optionsUrl);
    } else {
      this.options$ = of([]);
    }
  }
}
