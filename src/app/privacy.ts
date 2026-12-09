import { Component } from '@angular/core';
import { REPO } from './downloads';

/** The privacy policy, linked from the Google Play listing. Keep it in step with docs/play-store.md (Data safety) in the Yaparr repository. */
@Component({
  selector: 'app-privacy',
  template: `
    <section class="wrap prose">
      <h1>Yaparr privacy policy</h1>
      <p class="muted">Last changed: 9 December 2026.</p>

      <p>
        <strong>In short.</strong> Yaparr sends your messages, pictures, voice and shared screens directly between you and the
        people you talk to. When someone is offline and you have a Yaparr Cloud account, a copy of your messages also waits for
        them on Yaparr Cloud, locked so that we cannot read it. The app also sends us logs to help fix problems, which you can turn
        off. We do not use ads, trackers or analytics.
      </p>

      <h2>What stays on your devices</h2>
      <p>
        Your messages, pictures, rooms, blocks and settings are stored on your devices. A diagnostics log is kept on the device;
        it leaves if you choose to share it, or with the logs the app sends us (below).
      </p>

      <h2>Logs sent to us (on unless you turn it off)</h2>
      <p>
        To help us fix problems with calls and screen sharing, the app sends its recent log to us, at cloud.yaparr.com, when a
        call or screen share ends, when something fails, when you close the app and after a crash, and when you ask it to. You do
        not need an account for this. To stop it, turn off sending logs to the developer in Settings, under About.
      </p>
      <ul>
        <li>
          <strong>What is in it:</strong> what the app did, how your calls, shares and connections went, the version of the app and
          of your system, anything you write about a problem, and your name if you type one for this.
        </li>
        <li>
          <strong>What is never in it:</strong> your messages, pictures, voice or shared screen. Before anything is sent, the app
          removes keys and passwords, shortens ids and network addresses, and hides the names of the people and rooms it knows. A
          very short name, or one the app does not know, can be left in.
        </li>
        <li>
          <strong>What we do with it:</strong> we use it only to find and fix problems, do not sell or share it, and delete it
          after 14 days. Our server sees the address a log comes from, to limit how often one can be sent, and does not keep that
          address with the log.
        </li>
      </ul>

      <h2>What the people you talk to see</h2>
      <p>
        Because the connection is direct, the people in a room can see the network address (IP address) your device connects
        from, as with any direct connection. They also see your name and picture, and a small cloud next to your name if you are
        signed in to Yaparr Cloud.
      </p>

      <h2>Yaparr Cloud (optional)</h2>
      <p>
        Yaparr works without an account. If you sign in to a Yaparr Cloud server (ours, at cloud.yaparr.com, or one that you or a
        friend run), it keeps:
      </p>
      <ul>
        <li>
          <strong>Messages waiting for people who are away.</strong> When someone you know is away, a locked copy of a message you
          write in a room or in a direct chat, and of a picture you send, is left for them for up to 7 days. Nothing is left when
          everyone is connected, and you can turn this off in Settings. It is locked on your device with a key that only the
          people in the conversation have, so the server cannot read it. We can see that your account left or fetched something,
          when, how big it was and from which address, and an opaque id that stands for the room, but not what is in it or who the
          room's members are.
        </li>
        <li>
          <strong>Your email address,</strong> which names the account and is where Yaparr Cloud sends the links you ask for (see
          "Email from Yaparr Cloud" below), and a hash of your password.
        </li>
        <li>
          <strong>An encrypted backup</strong> of your profile and <strong>an encrypted copy of your name, rooms and blocks</strong>
          that keeps your devices the same. They are locked on your device with a recovery code that never leaves your devices, so
          the server cannot read them.
        </li>
        <li>
          <strong>How to wake your phone:</strong> a push address (from a UnifiedPush app, or a Firebase token if you choose
          Google's push), a device id, and a secret wake token (only a hash is kept). When someone writes to you while your phone
          is off, their app asks the server to wake your phone, and the server sends a push with no content: no name, no words,
          no room. The sender needs no account.
        </li>
        <li>
          <strong>A short log of server activity</strong> for running the service. A wake-up is logged by its outcome (sent,
          failed, rate limited) and nothing about who or where.
        </li>
      </ul>
      <p>We do not sell or share this data. It is used only to provide these features.</p>

      <h2>Email from Yaparr Cloud</h2>
      <p>
        Yaparr Cloud sends email for one purpose: a link that you asked for. That is a link to choose your password when you sign
        up or after you pay, and a link to reset a forgotten password. It never sends marketing, newsletters or notices you did not
        ask for. The links work once and expire (within an hour, or a day after paying). The email is sent through
        <a href="https://www.smtp2go.com">SMTP2GO</a>, a mail service that sees your email address and the message while it delivers
        it. Yaparr Cloud keeps no copy of the message, and its log records only that a message was sent, never to whom. A server that
        you or a friend run sends email only if its owner has set that up.
      </p>

      <h2>Paying for Yaparr Cloud (optional)</h2>
      <p>
        Yaparr Cloud on cloud.yaparr.com has a paid plan. Payments are handled by <a href="https://polar.sh">Polar</a>, who is the
        seller: Polar sees your email address, your card and your country, and sends your receipt. We never see your card. What
        Yaparr Cloud keeps is only the state of the subscription (that it is active, ending or over, and when the paid period
        ends), the ids Polar gives it, and a random number that stands for your account at Polar in place of your email address.
        Accounts that are not on the paid plan keep nothing of this. When you delete your account, its subscription is ended at
        Polar and what Yaparr Cloud keeps about it is removed; Polar keeps what the law asks of it, under its own policy.
      </p>

      <h2>Google's push (optional fallback)</h2>
      <p>
        If you choose Firebase push because you have no UnifiedPush app, Google delivers the content-free wake-up and sees your
        device token and the time. Nothing else is sent through it.
      </p>

      <h2>This website</h2>
      <p>
        This site sets no cookies and loads no third-party code. Invite and sign-up links keep their secret part after the
        <code>#</code>, which your browser never sends to us. To pick a download for your system, your browser asks GitHub for the
        latest release.
      </p>

      <h2>Deleting your data</h2>
      <p>
        You can delete your Yaparr Cloud account, with its backup, synced copy, push registrations and the locked messages it left
        for others, at
        <a href="https://cloud.yaparr.com/account/delete">cloud.yaparr.com/account/delete</a>. It is also linked from the app's
        Yaparr Cloud settings. Removing the app removes the data on the device. People you talked to keep the messages they
        received.
      </p>

      <h2>Children</h2>
      <p>Yaparr is not directed at children under 13, and we do not knowingly collect data from them.</p>

      <h2>Changes and contact</h2>
      <p>
        Changes are posted on this page. Questions about this policy or your data: open an issue at
        <a [href]="repo + '/issues'">the project on GitHub</a>.
      </p>
    </section>
  `,
})
export class Privacy {
  protected readonly repo = REPO;
}
