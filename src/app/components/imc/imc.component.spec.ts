import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ImcComponent } from './imc.component';
import { ImcService } from '../../services/imc.service';

describe('ImcComponent', () => {
  let component: ImcComponent;
  let fixture: ComponentFixture<ImcComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImcComponent],
      providers: [ImcService],
    }).compileComponents();

    fixture = TestBed.createComponent(ImcComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have certain style classes on div', () => {
    // Arrange
    const div = fixture.nativeElement.querySelector('div');

    // Act
    fixture.detectChanges();

    // Assert
    expect(div).toBeTruthy();
    expect(div.classList.contains('flex')).toBeTrue();
    expect(div.classList.contains('align-center')).toBeTrue();
    expect(div.classList.contains('column')).toBeTrue();
  });

  it('should have certain style classes on h1', () => {
    // Arrange
    const h1 = fixture.nativeElement.querySelector('h1');

    // Act
    fixture.detectChanges();

    // Assert
    expect(h1).toBeTruthy();
    expect(h1.classList.contains('primary')).toBeTrue();
  });

  it('should display welcome text', () => {
    // Arrange
    const compiled = fixture.nativeElement as HTMLElement;
    const title = compiled.querySelector('h1');
    const paragraph = compiled.querySelector('p');

    // Act
    fixture.detectChanges();

    // Assert
    expect(title?.textContent).toContain('IMC');
    expect(paragraph?.textContent).toContain('Share your data:');
  });

  it('should render inputs', () => {
    // Arrange
    const inputs = fixture.nativeElement.querySelectorAll('app-input');

    // Act
    fixture.detectChanges();

    // Assert
    expect(inputs).toBeTruthy();
    expect(inputs.length).toBe(2);
  });

  it('should render button', () => {
    // Arrange
    const button = fixture.nativeElement.querySelector('app-button');

    // Act
    fixture.detectChanges();

    // Assert
    expect(button).toBeTruthy();
  });

  it('should show IMC result on submit', () => {
    // Arrange
    component.imcModel.weight = 79.5;
    component.imcModel.height = 1.8;

    // Act
    component.onSubmit();
    fixture.detectChanges();

    // Assert
    expect(component.showResult).toBeTrue();
    expect(component.imcResult).toBe(24.5);
  });
});
