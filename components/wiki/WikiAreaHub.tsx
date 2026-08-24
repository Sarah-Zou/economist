import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { getCategoryBySlug, getConceptBySlug, getPublishedConceptFileSlugs } from '@/lib/mdx'
import {
  generateCollectionPageJsonLd,
  generateItemListJsonLd,
  generateWebPageJsonLd,
} from '@/lib/generateJsonLd'
import type { WikiHubConfig, WikiHubTopic } from '@/lib/wiki-hub-data'
import WikiLicenseFooter from './WikiLicenseFooter'

interface WikiAreaHubProps {
  config: WikiHubConfig
}

function topicHref(config: WikiHubConfig, topic: WikiHubTopic) {
  return `${config.basePath}/${topic.slug}`
}

export default function WikiAreaHub({ config }: WikiAreaHubProps) {
  const category = getCategoryBySlug(config.categorySlug, { includeNonPublished: true })
  if (!category) {
    throw new Error(`Wiki hub "${config.slug}" has no category registry.`)
  }

  const categoryTopicSlugs = category.concepts
    .map((concept) => concept.id)
    .filter((slug): slug is string => Boolean(slug))
  const configuredTopicSlugs = new Set(config.topics.map((topic) => topic.slug))
  const publishedFileSlugs = getPublishedConceptFileSlugs(config.categorySlug)
  const groupedTopicSlugs = config.groups.flatMap((group) => group.topicSlugs)
  const omittedTopics = categoryTopicSlugs.filter((slug) => !configuredTopicSlugs.has(slug))
  const unregisteredPublishedTopics = publishedFileSlugs.filter(
    (slug) => !categoryTopicSlugs.includes(slug)
  )
  const unregisteredTopics = config.topics
    .map((topic) => topic.slug)
    .filter((slug) => !categoryTopicSlugs.includes(slug))
  const ungroupedTopics = config.topics
    .map((topic) => topic.slug)
    .filter((slug) => !groupedTopicSlugs.includes(slug))
  const invalidStartTopics = config.startHere.filter((slug) => !configuredTopicSlugs.has(slug))
  const duplicateGroupedTopics = groupedTopicSlugs.filter(
    (slug, index) => groupedTopicSlugs.indexOf(slug) !== index
  )
  const hubConfigIssues = [
    unregisteredPublishedTopics.length > 0 &&
      `has published files missing from the category registry: ${unregisteredPublishedTopics.join(', ')}`,
    omittedTopics.length > 0 && `omits category topics: ${omittedTopics.join(', ')}`,
    unregisteredTopics.length > 0 &&
      `contains topics missing from the category registry: ${unregisteredTopics.join(', ')}`,
    ungroupedTopics.length > 0 &&
      `leaves topics outside a decision track: ${ungroupedTopics.join(', ')}`,
    invalidStartTopics.length > 0 &&
      `references unknown Start here topics: ${invalidStartTopics.join(', ')}`,
    duplicateGroupedTopics.length > 0 &&
      `places topics in multiple tracks: ${Array.from(new Set(duplicateGroupedTopics)).join(', ')}`,
  ].filter(Boolean)

  if (hubConfigIssues.length > 0) {
    throw new Error(`Wiki hub "${config.slug}" ${hubConfigIssues.join('; ')}.`)
  }

  const topics = config.topics.map((topic) => ({
    ...topic,
    available:
      getConceptBySlug(config.categorySlug, topic.slug, { includeNonPublished: true })?.status ===
      'published',
  }))
  const topicsBySlug = new Map(topics.map((topic) => [topic.slug, topic]))
  const availableTopics = topics.filter((topic) => topic.available)
  const availableCount = availableTopics.length
  const progress = Math.round((availableCount / topics.length) * 100)
  const canonicalUrl = `https://sarahzou.com${config.basePath}`
  const jsonLdDescription = `${config.description} ${topics.length} concepts organized into ${config.groups.length} decision tracks.`
  const itemListJsonLd = generateItemListJsonLd(
    availableTopics.map((topic) => ({
      name: topic.title,
      url: `https://sarahzou.com${topicHref(config, topic)}`,
      description: topic.summary,
    }))
  )
  const webPageJsonLd = generateWebPageJsonLd({
    title: config.title,
    description: jsonLdDescription,
    url: canonicalUrl,
    dateModified: config.lastUpdated,
  })
  const collectionPageJsonLd = generateCollectionPageJsonLd({
    title: config.title,
    description: jsonLdDescription,
    url: canonicalUrl,
    dateModified: config.lastUpdated,
  })

  return (
    <main className="resource-editorial min-h-screen bg-page">
      {availableTopics.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPageJsonLd) }}
      />

      <div className="section-shell py-6">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[12px] uppercase tracking-[0.12em] text-text-subtle"
        >
          <Link href="/wiki" className="transition-colors hover:text-brand-ink">
            Wiki library
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-text">{config.shortTitle}</span>
        </nav>
      </div>

      <section className="relative isolate min-h-[560px] overflow-hidden border-y border-border-soft bg-surface">
        <Image
          src={config.heroImage ?? `/images/wiki-${config.slug}-hero.webp`}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[76%_center] lg:object-center"
          priority
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(246,243,237,0.99)_0%,rgba(246,243,237,0.95)_48%,rgba(246,243,237,0.8)_72%,rgba(246,243,237,0.48)_100%)]"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(0deg,rgba(246,243,237,0.97)_0%,rgba(246,243,237,0.42)_52%,rgba(246,243,237,0.14)_100%)] lg:hidden"
          aria-hidden
        />

        <div className="section-shell relative z-10 grid min-h-[560px] gap-14 py-20 sm:py-24 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-24 lg:py-32">
          <div>
            <p className="kicker-accent">{config.areaLabel}</p>
            <h1 className="mt-6 max-w-[14ch] font-serif-playfair">{config.title}</h1>
            <p className="mt-7 max-w-[46rem] text-[17px] leading-[1.85] text-text-muted sm:text-[18px]">
              {config.description}
            </p>
            <p className="mt-7 max-w-[42rem] border-l border-brand pl-5 text-[15px] leading-[1.8] text-text">
              {config.intro}
            </p>
          </div>

          <aside className="border-t border-border pt-5">
            <p className="kicker-muted">The decision underneath</p>
            <p className="mt-4 font-serif-playfair text-[25px] leading-[1.25] text-ink">
              {config.guidingQuestion}
            </p>
            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-border-soft pt-5">
              <div>
                <dt className="kicker-muted">Concepts</dt>
                <dd className="mt-2 text-[20px] text-ink">{topics.length}</dd>
              </div>
              <div>
                <dt className="kicker-muted">Tracks</dt>
                <dd className="mt-2 text-[20px] text-ink">{config.groups.length}</dd>
              </div>
              <div>
                <dt className="kicker-muted">Published</dt>
                <dd className="mt-2 text-[20px] text-ink">{availableCount}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <section>
        <div className="section-shell py-20 sm:py-24 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[0.46fr_1.54fr] lg:gap-24">
            <div>
              <p className="kicker-muted">A practical sequence</p>
              <h2 id={`${config.slug}-start-heading`} className="mt-3 font-serif-playfair">
                Start here
              </h2>
              <p className="mt-5 max-w-xs text-[14px] leading-[1.75] text-text-muted">
                Follow these concepts in order for the shortest path from first principles to a
                usable operating decision.
              </p>
            </div>

            <ol
              className="border-t border-border-soft"
              aria-labelledby={`${config.slug}-start-heading`}
            >
              {config.startHere.map((slug, index) => {
                const topic = topicsBySlug.get(slug)
                if (!topic) return null

                const content = (
                  <>
                    <span className="pt-1 text-[12px] tracking-[0.14em] text-text-subtle">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-serif-playfair text-[24px] font-medium leading-[1.22] text-ink">
                        {topic.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-[1.75] text-text-muted">
                        {topic.summary}
                      </p>
                    </div>
                    <span
                      className={`pt-1 text-[11px] uppercase tracking-[0.13em] ${
                        topic.available ? 'text-brand-ink' : 'text-text-subtle'
                      }`}
                    >
                      {topic.available ? 'Available now' : `Scheduled · ${topic.phase}`}
                    </span>
                    {topic.available ? (
                      <ArrowRight
                        className="mt-1 hidden h-4 w-4 text-text-subtle transition-transform group-hover:translate-x-1 group-hover:text-ink lg:block"
                        aria-hidden
                      />
                    ) : (
                      <span aria-hidden="true" />
                    )}
                  </>
                )

                return (
                  <li key={topic.slug}>
                    {topic.available ? (
                      <Link
                        href={topicHref(config, topic)}
                        className="group grid gap-5 border-b border-border-soft py-8 lg:grid-cols-[2.75rem_minmax(0,1fr)_8rem_auto] lg:items-start lg:gap-8"
                      >
                        {content}
                      </Link>
                    ) : (
                      <div className="grid gap-5 border-b border-border-soft py-8 lg:grid-cols-[2.75rem_minmax(0,1fr)_8rem_auto] lg:items-start lg:gap-8">
                        {content}
                      </div>
                    )}
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-y border-border-soft bg-surface">
        <div className="section-shell py-20 sm:py-24 lg:py-32">
          <div className="grid gap-8 border-b border-border pb-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="kicker-muted">The full map</p>
              <h2 id={`${config.slug}-library-heading`} className="mt-3 font-serif-playfair">
                Explore by decision track
              </h2>
            </div>
            <div className="min-w-[230px]">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.13em] text-text-subtle">
                <span>Library progress</span>
                <span>
                  {availableCount}/{topics.length}
                </span>
              </div>
              <div className="mt-3 h-px bg-border">
                <div className="h-px bg-brand" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </div>

          <div aria-labelledby={`${config.slug}-library-heading`}>
            {config.groups.map((group, groupIndex) => (
              <section
                key={group.title}
                className="grid gap-10 border-b border-border-soft py-12 lg:grid-cols-[0.46fr_1.54fr] lg:gap-24"
                aria-labelledby={`${config.slug}-group-${groupIndex}`}
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-ink">
                    Track {String(groupIndex + 1).padStart(2, '0')}
                  </p>
                  <h3
                    id={`${config.slug}-group-${groupIndex}`}
                    className="mt-3 font-serif-playfair text-[26px] font-medium text-ink"
                  >
                    {group.title}
                  </h3>
                  <p className="mt-4 max-w-sm text-[14px] leading-[1.7] text-text-muted">
                    {group.description}
                  </p>
                </div>

                <div className="border-t border-border-soft">
                  {group.topicSlugs.map((slug) => {
                    const topic = topicsBySlug.get(slug)
                    if (!topic) return null

                    const topicBody = (
                      <>
                        <div>
                          <h4 className="font-serif-playfair text-[21px] font-medium leading-[1.25] text-ink">
                            {topic.title}
                          </h4>
                          <p className="mt-2 text-[14px] leading-[1.7] text-text-muted">
                            {topic.summary}
                          </p>
                        </div>
                        <div className="flex items-center justify-between gap-4 lg:block">
                          <span className="text-[10px] uppercase tracking-[0.13em] text-text-subtle">
                            {topic.phase}
                          </span>
                          <span
                            className={`mt-2 block text-[11px] uppercase tracking-[0.12em] ${
                              topic.available ? 'text-brand-ink' : 'text-text-subtle'
                            }`}
                          >
                            {topic.available ? 'Read guide' : 'On the roadmap'}
                          </span>
                        </div>
                        {topic.available ? (
                          <ArrowRight
                            className="mt-1 hidden h-4 w-4 text-text-subtle transition-transform group-hover:translate-x-1 group-hover:text-ink lg:block"
                            aria-hidden
                          />
                        ) : (
                          <span aria-hidden="true" />
                        )}
                      </>
                    )

                    return topic.available ? (
                      <Link
                        key={topic.slug}
                        href={topicHref(config, topic)}
                        className="group grid gap-5 border-b border-border-soft py-6 lg:grid-cols-[minmax(0,1fr)_7.5rem_auto] lg:items-start lg:gap-8"
                      >
                        {topicBody}
                      </Link>
                    ) : (
                      <article
                        key={topic.slug}
                        className="grid gap-5 border-b border-border-soft py-6 lg:grid-cols-[minmax(0,1fr)_7.5rem_auto] lg:items-start lg:gap-8"
                      >
                        {topicBody}
                      </article>
                    )
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="section-shell grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-20">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
              Built as a living reference
            </p>
            <h2 className="mt-4 max-w-[42rem] font-serif-playfair !text-white">
              Every guide sits inside a decision path.
            </h2>
            <p className="mt-4 max-w-[42rem] text-[15px] leading-[1.8] text-white/65">
              Published concepts stay linked from their track, while future additions enter the map
              with the context needed to use them well.
            </p>
          </div>
          <div className="lg:text-right">
            <Link
              href="/wiki"
              className="group inline-flex items-center gap-2 border-b border-white/50 pb-1 text-[15px] font-medium text-white"
            >
              Browse all wiki areas
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          </div>
        </div>
      </section>

      <div className="section-shell pb-20 pt-4 sm:pb-24">
        <WikiLicenseFooter />
      </div>
    </main>
  )
}
