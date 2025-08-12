import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { ButtonComponent } from '../form/button/button.component';
import { InputComponent } from '../form/input/input.component';
import { IMCModel } from '../../models/classes/imc.model';
import { ImcService } from '../../services/imc.service';

@Component({
  selector: 'app-imc',
  imports: [CommonModule, ButtonComponent, InputComponent],
  templateUrl: './imc.component.html',
  styleUrl: './imc.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImcComponent {
  imcModel = new IMCModel();
  imcService = inject(ImcService);
  imcResult: number = 0;
  showResult: boolean = false;

  onSubmit(): void {
    this.imcResult = this.imcService.calculate(
      this.imcModel.weight,
      this.imcModel.height
    );
    this.showResult = true;
  }
}
