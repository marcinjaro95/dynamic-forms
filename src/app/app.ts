import { ChangeDetectionStrategy, Component } from '@angular/core';

import { DynamicForm } from './dynamic-forms/components/dynamic-form/dynamic-form';
import { DynamicFormConfig } from './dynamic-forms/models/dynamic-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DynamicForm],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  title = 'Dynamic Forms Demo';

  formConfig: DynamicFormConfig = {
    fields: [
      {
        type: 'text',
        name: 'firstName',
        label: 'Imię',
        placeholder: 'Wpisz imię',
        validators: ['required', 'minLength:3']
      },
      {
        type: 'select',
        name: 'country',
        label: 'Kraj',
        placeholder: 'Wybierz kraj',
        optionsUrl: 'assets/mock-countries.json'
      }
    ]
  };

  onSubmit(value: any) {
    console.log('Form value:', value);
    alert('Zobacz konsolę – wartości formularza są tam zalogowane.');
  }
}
