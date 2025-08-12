import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ImcService {
  calculate(weight: number, height: number): number {
    const imc = weight / Math.pow(height, 2);
    return parseFloat(imc.toFixed(1));
  }
}
