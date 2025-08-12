import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { NavbarComponent } from './navbar.component';

describe('NavbarComponent', () => {
  let component: NavbarComponent;
  let fixture: ComponentFixture<NavbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarComponent],
      providers: [provideRouter(routes)],
    }).compileComponents();

    fixture = TestBed.createComponent(NavbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have certain style classes on header', () => {
    // Arrange
    const header = fixture.nativeElement.querySelector('header');

    // Act
    fixture.detectChanges();

    // Assert
    expect(header).toBeTruthy();
    expect(header.classList.contains('bg-primary')).toBeTrue();
  });

  it('should have certain style classes on nav', () => {
    // Arrange
    const nav = fixture.nativeElement.querySelector('nav');

    // Act
    fixture.detectChanges();

    // Assert
    expect(nav).toBeTruthy();
    expect(nav.classList.contains('flex')).toBeTrue();
    expect(nav.classList.contains('justify-center')).toBeTrue();
  });

  it('should have certain style classes on item list', () => {
    // Arrange
    const ul = fixture.nativeElement.querySelector('ul');

    // Act
    fixture.detectChanges();

    // Assert
    expect(ul).toBeTruthy();
    expect(ul.classList.contains('flex')).toBeTrue();
  });

  it('should have two itens on the list', () => {
    // Arrange
    const listItems = fixture.nativeElement.querySelectorAll('li');

    // Act
    fixture.detectChanges();

    // Assert
    expect(listItems).toBeTruthy();
    expect(listItems.length).toBe(2);
  });

  it('should have certain style classes on each item', () => {
    // Arrange
    const listItems = fixture.nativeElement.querySelectorAll('li');

    // Act
    fixture.detectChanges();

    // Assert
    listItems.forEach((li: HTMLElement) => {
      expect(li.classList.contains('p-small')).toBeTrue();
      expect(li.classList.contains('pointer')).toBeTrue();
      expect(li.classList.contains('secondary')).toBeTrue();
    });
  });
});
