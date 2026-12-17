import { Component, ContentChild, Input, TemplateRef, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'om-bento-item',
  template: '',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
})
export class NgxBentoItemComponent {
  @ContentChild('bentoBg', {read: TemplateRef}) bgTpl!: TemplateRef<any>;
  @ContentChild('bentoFg', {read: TemplateRef}) fgTpl!: TemplateRef<any>;

  @Input() colSpan?: number;
  @Input() rowSpan?: number;
}
