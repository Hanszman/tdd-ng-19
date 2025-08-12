import { CommonModule } from '@angular/common';
import {
  Component,
  ChangeDetectionStrategy,
  input,
  output,
} from '@angular/core';

@Component({
  selector: 'app-input',
  imports: [CommonModule],
  templateUrl: './input.component.html',
  styleUrl: './input.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputComponent {
  label = input<string>('');
  value = input<number>(0);
  valueChange = output<number>();

  onInput(event: Event) {
    const inputValue = Number((event.target as HTMLInputElement).value);
    this.valueChange.emit(inputValue);
  }
}
