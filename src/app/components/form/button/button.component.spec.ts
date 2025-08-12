import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButtonComponent } from './button.component';

describe('ButtonComponent', () => {
  let component: ButtonComponent;
  let fixture: ComponentFixture<ButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have certain style classes on button', () => {
    // Arrange
    const button = fixture.nativeElement.querySelector('button');

    // Act
    fixture.detectChanges();

    // Assert
    expect(button).toBeTruthy();
    expect(button.classList.contains('bg-primary')).toBeTrue();
    expect(button.classList.contains('secondary')).toBeTrue();
    expect(button.classList.contains('border-radius')).toBeTrue();
    expect(button.classList.contains('p-small')).toBeTrue();
    expect(button.classList.contains('m-small')).toBeTrue();
  });

  it('should display the input title', () => {
    // Arrange
    const button = fixture.nativeElement.querySelector('button');
    fixture.componentRef.setInput('title', 'Save');

    // Act
    fixture.detectChanges();

    // Assert
    expect(button.textContent).toContain('Save');
  });

  it('should emit event when button is clicked', () => {
    // Arrange
    spyOn(component.action, 'emit');
    const button = fixture.nativeElement.querySelector('button');

    // Act
    button.click();

    // Assert
    expect(component.action.emit).toHaveBeenCalled();
  });
});
