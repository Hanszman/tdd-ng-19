import { TestBed } from '@angular/core/testing';
import { ImcService } from './imc.service';

describe('ImcService', () => {
  let service: ImcService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ImcService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should calculate IMC correctly', () => {
    // Arrange
    const weight = 79.5;
    const height = 1.8;

    // Act
    const result = service.calculate(weight, height);

    // Assert
    expect(result).toBe(24.5);
  });
});
