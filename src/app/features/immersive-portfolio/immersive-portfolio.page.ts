import {
	ChangeDetectionStrategy,
	Component,
	computed,
	signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { LogoIcon } from '@shared/components';
import { DeckSlideDirective } from '@shared/components/organisms/portfolio-deck/deck-slide.directive';
import { PortfolioDeckComponent } from '@shared/components/organisms/portfolio-deck/portfolio-deck.component';
import {
	PORTFOLIO_EXPERIENCES,
	PORTFOLIO_PROJECTS,
} from './immersive-portfolio.data';

/** Opt-in design prototype. The existing HomePage and Contentful CV are unchanged. */
@Component({
	selector: 'app-immersive-portfolio-page',
	imports: [PortfolioDeckComponent, DeckSlideDirective, LogoIcon, RouterLink],
	templateUrl: './immersive-portfolio.page.html',
	styleUrl: './immersive-portfolio.page.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImmersivePortfolioPage {
	protected readonly experiences = PORTFOLIO_EXPERIENCES;
	protected readonly projects = PORTFOLIO_PROJECTS;
	protected readonly experienceIndex = signal(0);
	protected readonly projectIndex = signal(0);
	protected readonly activeIndex = signal(0);
	protected readonly experience = computed(
		() => this.experiences[this.experienceIndex()]
	);
	protected readonly project = computed(
		() => this.projects[this.projectIndex()]
	);
}
