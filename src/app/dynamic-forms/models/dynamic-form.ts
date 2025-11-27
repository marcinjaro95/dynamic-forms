export interface DynamicFormConfig {
  fields: DynamicFieldConfig[];
}

export type DynamicFieldType = 'text' | 'select';

export interface DynamicFieldConfig {
  type: DynamicFieldType;
  name: string;
  label?: string;
  placeholder?: string;
  defaultValue?: any;
  validators?: string[];
  asyncValidators?: string[];
  options?: DynamicOption[];
  optionsUrl?: string;
  disabled?: boolean;
}

export interface DynamicOption {
  value: string | number;
  label: string;
}
