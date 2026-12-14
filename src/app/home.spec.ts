import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Home } from './home';

describe('Home', () => {
  it('names SignPath Foundation beside the downloads, as their application asks', async () => {
    await TestBed.configureTestingModule({ imports: [Home], providers: [provideRouter([])] }).compileComponents();
    const f = TestBed.createComponent(Home);
    f.detectChanges();
    const line = (f.nativeElement as HTMLElement).querySelector('.signing')!;
    expect(line.textContent!.replace(/\s+/g, ' ')).toContain('certificate by SignPath Foundation');
    expect(line.querySelector('a[href="/code-signing"]')).toBeTruthy();
  });
});
