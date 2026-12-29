import { DOCUMENT, NgTemplateOutlet } from '@angular/common';
import {
	afterNextRender,
	ChangeDetectionStrategy,
	Component,
	computed,
	contentChildren,
	ElementRef,
	inject,
	input,
	output,
	signal,
	viewChild,
	viewChildren,
} from '@angular/core';
import { DeckSlideDirective } from './deck-slide.directive';

/**
 * Presentation shell. No Router, content API or project/experience knowledge.
 * The scroll container is the source of truth for the active slide.
 */
@Component({
	selector: 'app-portfolio-deck',
	imports: [NgTemplateOutlet],
	templateUrl: './portfolio-deck.component.html',
	styleUrl: './portfolio-deck.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PortfolioDeckComponent {
	/** Genuine async load state, supplied by the consuming page. */
	readonly loading = input(false);
	/** Optional, non-blocking entrance animation for an already loaded deck. */
	readonly animateEntrance = input(true);
	readonly introTitle = input('');
	readonly activeSlideChange = output<number>();

	readonly slides = contentChildren(DeckSlideDirective);
	protected readonly activeIndex = signal(0);
	protected readonly activeSlide = computed<DeckSlideDirective | undefined>(
		() => this.slides()[this.activeIndex()]
	);
	protected readonly progress = computed(() =>
		this.slides().length
			? ((this.activeIndex() + 1) / this.slides().length) * 100
			: 0
	);
	protected readonly entered = signal(false);

	private readonly document = inject(DOCUMENT);
	private readonly viewport =
		viewChild.required<ElementRef<HTMLElement>>('viewport');
	private readonly sections = viewChildren<ElementRef<HTMLElement>>('section');

	constructor() {
		// Browser only: SSR emits usable contents without a blocking splash screen.
		afterNextRender(() => this.entered.set(true));
	}

	goTo(index: number): void {
		const target = this.sections()[index]?.nativeElement;
		if (!target || !Number.isInteger(index)) return;

		const viewport = this.viewport().nativeElement;
		const reduceMotion =
			this.document.defaultView?.matchMedia('(prefers-reduced-motion: reduce)')
				.matches ?? false;

		viewport.scrollTo({
			top: this.getSectionTop(target, viewport),
			behavior: reduceMotion ? 'auto' : 'smooth',
		});
	}

	protected onScroll(): void {
		const viewport = this.viewport().nativeElement;
		// Use a reading line inside the viewport, including slides taller than it.
		const readingLine = viewport.scrollTop + viewport.clientHeight * 0.4;
		let current = 0;

		for (const [index, section] of this.sections().entries()) {
			if (this.getSectionTop(section.nativeElement, viewport) > readingLine)
				break;
			current = index;
		}

		if (current !== this.activeIndex()) {
			this.activeIndex.set(current);
			this.activeSlideChange.emit(current);
		}
	}

	protected onKeydown(event: KeyboardEvent): void {
		// Leave text fields, links and controls (including nested tabs) alone.
		if (event.target !== this.viewport().nativeElement) return;
		const index = this.activeIndex();
		const last = this.slides().length - 1;
		let target: number;

		switch (event.key) {
			case 'ArrowDown':
			case 'PageDown':
			case 'ArrowRight':
				target = Math.min(index + 1, last);
				break;
			case 'ArrowUp':
			case 'PageUp':
			case 'ArrowLeft':
				target = Math.max(index - 1, 0);
				break;
			case 'Home':
				target = 0;
				break;
			case 'End':
				target = last;
				break;
			default:
				return;
		}

		if (target < 0) return;
		// Tall content remains readable with the keyboard on mobile or zoom.
		const section = this.sections()[index]?.nativeElement;
		if (
			section &&
			section.offsetHeight > this.viewport().nativeElement.clientHeight + 1 &&
			['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown'].includes(event.key)
		)
			return;

		event.preventDefault();
		this.goTo(target);
	}

	private getSectionTop(section: HTMLElement, viewport: HTMLElement): number {
		return (
			section.getBoundingClientRect().top -
			viewport.getBoundingClientRect().top +
			viewport.scrollTop
		);
	}
}
