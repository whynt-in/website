import type { ImageMetadata } from 'astro'

type PortfolioDataType = {
	title: string
	subtitle: string
	image: ImageMetadata
	link: string
}

// Images to be shown on portfolio
import vinayachandranDiagramsImage from '../../assets/portfolio/vinayachandran-diagrams.webp'
import luucesse from '../../assets/alliances/luucesse-logo.webp'

export const portfolioData: Array<Array<PortfolioDataType>> = [
	[
		{
			title: 'Luucesse | Content • Ads • Leads',
			subtitle:
				'Luucesse is a digital marketing agency that specializes in content creation, advertising, and lead generation.',
			image: luucesse,
			link: 'https://luucesse.whynt.in/'
		}
	],
	[
		{
			title: 'Vinayachandran Diagrams',
			subtitle:
				'A visual language for software error triage, inspired by the NFPA 704 Safety Diamond.',
			image: vinayachandranDiagramsImage,
			link: 'https://vinayachandran-diagrams.whynt.in/'
		}
	]
]
