import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'ot-code-block',
  templateUrl: './code-block.html',
  styleUrl: './code-block.scss',
  host: {
    '[attr.data-tone]': 'tone()',
  },
})
export class CodeBlock {
  /** Source text shown in the pre/code region. */
  readonly code = input.required<string>();
  /** Accessible name for the code region. */
  readonly label = input('Code sample');
  /** Optional short language / context chip. */
  readonly meta = input('');
  /** Visual tone: dark panels vs paper (local-start). */
  readonly tone = input<'dark' | 'paper'>('dark');

  protected readonly copied = signal(false);
  private copyTimer: ReturnType<typeof setTimeout> | undefined;

  protected async copy(): Promise<void> {
    const text = this.code();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.left = '-9999px';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    this.copied.set(true);
    clearTimeout(this.copyTimer);
    this.copyTimer = setTimeout(() => this.copied.set(false), 1600);
  }
}
