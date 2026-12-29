import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DeckSlideDirective } from './deck-slide.directive';
import { PortfolioDeckComponent } from './portfolio-deck.component';

@Component({
	imports: [PortfolioDeckComponent, DeckSlideDirective],
	template: `
		<app-portfolio-deck
			[animateEntrance]="false"
			[loading]="loading()"
			(activeSlideChange)="changes.push($event)">
			<span deckBrand>LG</span>
			<ng-template appDeckSlide="Home" command="Bienvenue">Accueil</ng-template>
			<ng-template appDeckSlide="About" command="À propos"
				>Présentation</ng-template
			>
		</app-portfolio-deck>
	`,
})
class TestHost {
	readonly loading = signal(false);
	readonly changes: number[] = [];
}

describe('PortfolioDeckComponent', () => {
	it('renders projected content and enables navigation', () => {
		const fixture = TestBed.createComponent(TestHost);
		fixture.detectChanges();
		const root = fixture.nativeElement as HTMLElement;
		const sections = root.querySelectorAll('.deck-slide');
		expect(sections.length).toBe(2);
		expect(sections[0].textContent).toContain('Accueil');
		expect(sections[1].textContent).toContain('Présentation');
		expect(root.querySelector('[aria-current="page"]')?.textContent).toContain(
			'Home'
		);
		expect(
			root.querySelector<HTMLButtonElement>('[aria-label="Écran précédent"]')
				?.disabled
		).toBeTrue();
	});

	it('ignores invalid indexes and scrolls inside its own viewport', () => {
		const fixture = TestBed.createComponent(TestHost);
		fixture.detectChanges();
		const root = fixture.nativeElement as HTMLElement;
		const deck = fixture.debugElement.query(
			By.directive(PortfolioDeckComponent)
		).componentInstance as PortfolioDeckComponent;
		const viewport = root.querySelector<HTMLElement>('.deck-viewport')!;
		const scroll = spyOn(viewport, 'scrollTo');
		deck.goTo(-1);
		deck.goTo(10);
		expect(scroll).not.toHaveBeenCalled();
		deck.goTo(1);
		expect(scroll).toHaveBeenCalledTimes(1);
	});

	it('updates current slide, terminal and progress from actual scroll', () => {
		const fixture = TestBed.createComponent(TestHost);
		fixture.detectChanges();
		const root = fixture.nativeElement as HTMLElement;
		const viewport = root.querySelector<HTMLElement>('.deck-viewport')!;
		const sections = root.querySelectorAll<HTMLElement>('.deck-slide');
		spyOnProperty(viewport, 'clientHeight', 'get').and.returnValue(600);
		spyOnProperty(viewport, 'scrollTop', 'get').and.returnValue(600);
		spyOn(viewport, 'getBoundingClientRect').and.returnValue(
			new DOMRect(0, 0, 800, 600)
		);
		spyOn(sections[0], 'getBoundingClientRect').and.returnValue(
			new DOMRect(0, -600, 800, 600)
		);
		spyOn(sections[1], 'getBoundingClientRect').and.returnValue(
			new DOMRect(0, 0, 800, 600)
		);
		viewport.dispatchEvent(new Event('scroll'));
		fixture.detectChanges();
		expect(fixture.componentInstance.changes).toEqual([1]);
		expect(root.querySelector('.terminal')?.textContent).toContain('À propos');
		expect(root.querySelector('[aria-current="page"]')?.textContent).toContain(
			'About'
		);
		expect(
			root.querySelector<HTMLButtonElement>('[aria-label="Écran suivant"]')
				?.disabled
		).toBeTrue();
	});

	it('exposes loading only when the caller says data is loading', () => {
		const fixture = TestBed.createComponent(TestHost);
		fixture.detectChanges();
		const root = fixture.nativeElement as HTMLElement;
		expect(root.querySelector('[role="status"]')).toBeNull();
		fixture.componentInstance.loading.set(true);
		fixture.detectChanges();
		expect(root.querySelector('[role="status"]')?.textContent).toContain(
			'Chargement'
		);
		expect(
			root.querySelector('.deck-viewport')?.hasAttribute('inert')
		).toBeTrue();
		fixture.componentInstance.loading.set(false);
		fixture.detectChanges();
		expect(root.querySelector('[role="status"]')).toBeNull();
		expect(
			root.querySelector('.deck-viewport')?.hasAttribute('inert')
		).toBeFalse();
	});
});
