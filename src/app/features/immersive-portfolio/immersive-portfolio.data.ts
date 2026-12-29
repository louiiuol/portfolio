export interface PortfolioExperience {
	readonly company: string;
	readonly period: string;
	readonly role: string;
	readonly highlights: readonly string[];
	readonly technologies: readonly string[];
}

export interface PortfolioProject {
	readonly name: string;
	readonly category: string;
	readonly description: string;
	readonly result: string;
	readonly technologies: readonly string[];
	readonly href?: string;
}

export const PORTFOLIO_EXPERIENCES: readonly PortfolioExperience[] = [
	{
		company: 'Optee',
		period: 'Sept. 2024 – Avril 2026',
		role: 'Développeur Full-stack → Lead Developer / CTO',
		highlights: [
			'Conception et développement de Pisteur.io en 4 mois, avec plus d’un million de bâtiments.',
			'Optimisation des recherches SQL complexes : des timeouts à environ 2 secondes.',
			'Architecture Nx, API typées, CI/CD et mentorat de 2 développeurs juniors.',
		],
		technologies: ['Angular', 'TypeScript', 'Nx', 'PostgreSQL', 'tRPC'],
	},
	{
		company: 'Vidmizer',
		period: 'Nov. 2020 – Mai 2024',
		role: 'Développeur Front-end → Lead Developer',
		highlights: [
			'Conception de contrats REST et réalisation/évolution de 5 applications et services.',
			'Architecture front-end de GreenEncoder : dashboard utilisateur et back-office CRM.',
			'Lecteur vidéo configurable et embarquable, mentorat de 3 juniors et revues de code.',
		],
		technologies: ['Angular', 'TypeScript', 'NestJS', 'Video.js', 'API REST'],
	},
	{
		company: 'Société Générale',
		period: 'Oct. 2018 – Sept. 2020',
		role: 'Full-stack Angular & Java',
		highlights: [
			'Application bancaire de génération de mandats de prélèvement.',
			'Tableau dynamique intégré à la bibliothèque UI du groupe.',
			'Contributions aux API Spring Boot, tests et CI/CD.',
		],
		technologies: ['Angular', 'Java', 'Spring Boot', 'CI/CD'],
	},
];

export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
	{
		name: 'La Méthode Claire',
		category: 'Projet personnel · Application pédagogique',
		description:
			'Une bibliothèque de leçons, un suivi de progression et une administration des contenus. Du front Angular aux services NestJS, jusqu’au déploiement et aux sauvegardes.',
		result: 'De A à Z : public, enseignants et administration.',
		technologies: ['Angular', 'NestJS', 'MySQL', 'Docker'],
		href: 'https://www.methode-claire.fr/',
	},
	{
		name: 'Pisteur.io',
		category: 'Optee · Application métier',
		description:
			'Une recherche multicritère qui croise environ 50 filtres. En adaptant les jointures SQL aux filtres utilisés, les recherches complexes auparavant en timeout répondaient en environ deux secondes.',
		result: 'Plus d’un million de bâtiments.',
		technologies: ['Angular', 'Nx', 'TypeScript', 'PostgreSQL'],
		href: 'https://pisteur.io/',
	},
	{
		name: 'GreenEncoder',
		category: 'Vidmizer · Architecture front-end',
		description:
			'Conception des architectures Angular et de composants réutilisables, pour des interfaces métier cohérentes et maintenables.',
		result: 'Un dashboard utilisateur et un back-office CRM.',
		technologies: ['Angular', 'TypeScript', 'API REST'],
	},
];
