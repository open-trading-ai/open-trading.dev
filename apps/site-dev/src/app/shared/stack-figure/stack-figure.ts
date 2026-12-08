import { Component } from '@angular/core';
import { CodeBlock } from '../code-block/code-block';
import { STACK_FIGURE } from '../stack-figure';

@Component({
  selector: 'ot-stack-figure',
  imports: [CodeBlock],
  templateUrl: './stack-figure.html',
  styleUrl: './stack-figure.scss',
})
export class StackFigure {
  protected readonly figure = STACK_FIGURE;
}
