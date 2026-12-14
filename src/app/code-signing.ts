import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { REPO } from './downloads';

/** The code signing policy SignPath Foundation asks a project to publish (https://signpath.org/terms). */
@Component({
  selector: 'app-code-signing',
  imports: [RouterLink],
  template: `
    <section class="wrap prose">
      <h1>Code signing policy</h1>

      <p>
        Free code signing provided by <a href="https://about.signpath.io">SignPath.io</a>, certificate by
        <a href="https://signpath.org">SignPath Foundation</a>.
      </p>
      <p>Signing is being set up, so the current downloads are not signed yet.</p>

      <p>
        This covers the Yaparr application. It is free software, and its source is on
        <a [href]="repo">GitHub</a>. What is signed is built from that source by the release workflow there.
      </p>

      <h2>Team roles</h2>
      <ul>
        <li><strong>Committers and reviewers:</strong>&ngsp;<a href="https://github.com/zburtle">zburtle</a></li>
        <li><strong>Approvers:</strong>&ngsp;<a href="https://github.com/zburtle">zburtle</a></li>
      </ul>
      <p>Changes proposed by anyone else are reviewed before they are merged, and each signing request is approved by hand.</p>

      <h2>Privacy</h2>
      <p>
        See the <a routerLink="/privacy">privacy policy</a> for what Yaparr sends over the network, including the logs it sends
        to help fix problems and how to turn that off.
      </p>
    </section>
  `,
})
export class CodeSigning {
  protected readonly repo = REPO;
}
