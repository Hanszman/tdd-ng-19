import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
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
    expect(title?.textContent).toContain('Welcome to the IMC calculator!');
    expect(paragraph?.textContent).toContain(
      "Here you call calculate if you're healthy or not."
    );
  });
});
