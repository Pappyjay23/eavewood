import Image from "next/image";
import northlightHall from "@/assets/work-northlight-hall.jpg";
import { ActionPill } from "@/components/ui/action-pill";
import { ArrowRightIcon, PlayIcon } from "@/components/ui/icons";
import { homeContent } from "@/content/home";
import { emitWorkPreview } from "@/lib/work-preview";
import {
	ASIDE,
	CARD,
	CARD_TRACE,
	COPY,
	HEADLINE,
	HEADLINE_EM,
	LEAD_CLUSTER,
	LINE,
	LINE_MASK,
	NOTE,
} from "./hero-styles";

const { hero, work } = homeContent;
const featuredProject =
	work.projects.find((project) => project.slug === hero.featuredCard.slug) ??
	work.projects[0];

/**
 * Hero copy in normal flow at the bottom of the hero. Intrinsic flex wrapping
 * handles every width — wide row → wrapped rows → centred column — with no
 * width breakpoints. Portrait (4:5 via `tall:`) keeps the centred column and
 * hides the featured card.
 */
export function HeroCopy() {
	return (
		<div className={COPY} data-hero-copy>
			<div className={LEAD_CLUSTER}>
				<h1 className={HEADLINE} data-hero-headline>
					<span className={LINE_MASK}>
						<span className={LINE} data-hero-line>
							{hero.headline.line1}
						</span>
					</span>
					<span className={LINE_MASK}>
						<span className={LINE} data-hero-line>
							{hero.headline.line2.before}
							<em className={HEADLINE_EM}>{hero.headline.line2.accent}</em>
							{hero.headline.line2.after}
						</span>
					</span>
					<span className={LINE_MASK}>
						<span className={LINE} data-hero-line>
							{hero.headline.line3}
						</span>
					</span>
				</h1>

				<div className={CARD} data-hero-card>
					<button
					type='button'
					aria-haspopup='dialog'
					aria-label={`Open ${featuredProject.title[0]} ${featuredProject.title[1]} preview — featured work`}
					onClick={(event) =>
						emitWorkPreview(featuredProject.slug, event.currentTarget)
					}
					className='group/card relative block w-full cursor-pointer rounded-[14px] border border-glass-border bg-glass p-2 text-left no-underline backdrop-blur-md transition-colors duration-200 hover:border-edge-hover focus-visible:border-edge-hover'>
					<span className="relative mb-2 block aspect-video w-full overflow-hidden rounded-[10px] bg-surface-raised after:pointer-events-none after:absolute after:inset-0 after:bg-media-overlay after:content-['']">
						<Image
							src={northlightHall}
							alt=''
							fill
							sizes='260px'
							className='object-cover object-[50%_48%]'
						/>
						<span
							aria-hidden='true'
							className='absolute inset-0 z-1 flex items-center justify-center'>
							<span className='relative flex h-7.5 w-7.5 items-center justify-center rounded-full border border-control-border bg-glass-control text-white backdrop-blur-md transition-transform duration-150 ease-out group-hover/card:scale-105 group-focus-visible/card:scale-105 motion-reduce:transition-none'>
								<PlayIcon className='ml-0.5 block h-3.75 w-3.75' />
							</span>
						</span>
					</span>
					<span className='flex items-center justify-between gap-2 px-0.75'>
						<span>
							<span className='block text-[13px] leading-tight font-medium text-strong'>
								{featuredProject.title[0]} {featuredProject.title[1]}
							</span>
							<span className='block text-[9px] leading-3 font-medium tracking-widest text-accent-solid uppercase'>
								{hero.featuredCard.tag}
							</span>
						</span>
						<ArrowRightIcon className='block h-4 w-4 flex-none text-brand transition-transform duration-150 ease-out group-hover/card:translate-x-1 group-focus-visible/card:translate-x-1 motion-reduce:transition-none' />
					</span>
				</button>
				<span aria-hidden='true' className={CARD_TRACE} data-card-trace />
				</div>
			</div>

			<div className={ASIDE}>
				<p className={NOTE} data-hero-note>
					{hero.note}
				</p>
				<div className='pointer-events-auto' data-hero-pill>
					<ActionPill href={hero.cta.href} variant='action'>
						{hero.cta.label}
					</ActionPill>
				</div>
			</div>
		</div>
	);
}
