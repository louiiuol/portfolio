import { Directive, inject, input, TemplateRef } from '@angular/core';

export type DeckTone = 'gradient' | 'light' | 'dark';

/** A projected, labelled slide; the deck owns navigation, not its contents. */
@Directive({ selector: 'ng-template[appDeckSlide]' })
export class DeckSlideDirective {
	readonly label = input.required<string>({ alias: 'appDeckSlide' });
	readonly command = input.required<string>();
	readonly tone = input<DeckTone>('light');
	readonly template = inject(TemplateRef<unknown>);
}
