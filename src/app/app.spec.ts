import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app.component';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    localStorage.removeItem('token');

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should redirect unauthorized user and render login form', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/private/home');
    harness.detectChanges();

    const compiled = harness.routeNativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Вход');
    expect(compiled.querySelector('app-input')).toBeTruthy();
    expect(compiled.querySelector('app-password-input')).toBeTruthy();
    expect(compiled.querySelector('app-button')).toBeTruthy();
  });
});
