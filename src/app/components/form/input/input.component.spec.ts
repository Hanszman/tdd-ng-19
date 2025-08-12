import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InputComponent } from './input.component';

describe('InputComponent', () => {
  let component: InputComponent;
  let fixture: ComponentFixture<InputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have certain style classes on input', () => {
    // Arrange
    const input = fixture.nativeElement.querySelector('input');

    // Act
    fixture.detectChanges();

    // Assert
    expect(input).toBeTruthy();
    expect(input.classList.contains('border-radius')).toBeTrue();
    expect(input.classList.contains('p-small')).toBeTrue();
    expect(input.classList.contains('m-small')).toBeTrue();
    expect(input.classList.contains('border-solid')).toBeTrue();
  });

  it('should display the input label', () => {
    // Arrange
    const label = fixture.nativeElement.querySelector('label');
    fixture.componentRef.setInput('label', 'Type your age:');

    // Act
    fixture.detectChanges();

    // Assert
    expect(label.textContent).toContain('Type your age:');
  });

  it('should display the input value', () => {
    // Arrange
    const input = fixture.nativeElement.querySelector('input');
    fixture.componentRef.setInput('value', 18);

    // Act
    fixture.detectChanges();

    // Assert
    expect(input.value).toContain(18);
  });

  it('should emit event when input is changed', () => {
    // Arrange
    spyOn(component.valueChange, 'emit');
    const input = fixture.nativeElement.querySelector('input');

    // Act
    input.value = 42;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    // Assert
    expect(component.valueChange.emit).toHaveBeenCalledWith(42);
  });
});
