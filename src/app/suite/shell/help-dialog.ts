import { Component, output } from '@angular/core';
import { ModalDialog } from '@tomasakko/suite-ui-angular';

/** Opened from the help icon in the top right. For now it only credits the icons and the free D&D rules. */
@Component({
  selector: 'app-help-dialog',
  imports: [ModalDialog],
  template: `
    <suite-modal-dialog
      heading="Help"
      submitLabel="Close"
      [cancelLabel]="null"
      (submitted)="closed.emit()"
      (cancelled)="closed.emit()"
    >
      <section>
        <h3>Credits</h3>
        <p>
          Icons by Lorc, Delapouite and contributors from
          <a href="https://game-icons.net" target="_blank" rel="noopener">game-icons.net</a>,
          licensed under
          <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener"
            >CC BY 3.0</a
          >.
        </p>
        <p>
          This work includes material from the System Reference Document 5.2.1 ("SRD 5.2.1") by
          Wizards of the Coast LLC, available at
          <a href="https://www.dndbeyond.com/srd" target="_blank" rel="noopener"
            >https://www.dndbeyond.com/srd</a
          >. The SRD 5.2.1 is licensed under the Creative Commons Attribution 4.0 International
          License, available at
          <a
            href="https://creativecommons.org/licenses/by/4.0/legalcode"
            target="_blank"
            rel="noopener"
            >https://creativecommons.org/licenses/by/4.0/legalcode</a
          >.
        </p>
      </section>
    </suite-modal-dialog>
  `,
  styles: `
    h3 {
      margin: 0 0 4px;
      font-size: 14px;
      font-weight: 600;
    }

    p {
      margin: 0 0 8px;
    }

    a {
      color: inherit;
      text-decoration: underline;
    }

    a:focus-visible {
      outline: 2px solid var(--color-text);
      outline-offset: 2px;
    }
  `,
})
export class HelpDialog {
  readonly closed = output<void>();
}
