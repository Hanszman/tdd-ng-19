import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NotFoundComponent } from './not-found.component';

describe('NotFoundComponent', () => {
  let component: NotFoundComponent;
  let fixture: ComponentFixture<NotFoundComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotFoundComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NotFoundComponent);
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

  it('should display not found text', () => {
    // Arrange
    const compiled = fixture.nativeElement as HTMLElement;
    const title = compiled.querySelector('h1');
    const paragraph = compiled.querySelector('p');

    // Act
    fixture.detectChanges();

    // Assert
    expect(title?.textContent).toContain('404');
    expect(paragraph?.textContent).toContain(
      "Sorry... This page you're looking for does not exist."
    );
  });
});
