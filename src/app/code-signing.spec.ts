import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CodeSigning } from './code-signing';

describe('CodeSigning', () => {
  it('carries what SignPath Foundation asks for', async () => {
    await TestBed.configureTestingModule({ imports: [CodeSigning], providers: [provideRouter([])] }).compileComponents();
    const f = TestBed.createComponent(CodeSigning);
    f.detectChanges();
    const el: HTMLElement = f.nativeElement;
    const text = el.textContent!.replace(/\s+/g, ' ');
    expect(el.querySelector('h1')?.textContent).toContain('Code signing policy');
    expect(text).toContain('Free code signing provided by SignPath.io, certificate by SignPath Foundation');
    expect(el.querySelector('a[href="https://about.signpath.io"]')).toBeTruthy();
    expect(el.querySelector('a[href="https://signpath.org"]')).toBeTruthy();
    expect(text).toContain('Committers and reviewers');
    expect(text).toContain('Committers and reviewers: zburtle');
    expect(text).toContain('Approvers');
    expect(el.querySelector('a[href="/privacy"]')).toBeTruthy();
  });
});
