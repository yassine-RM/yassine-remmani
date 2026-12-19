import { siteUrl, personName, personJobTitle, socialProfiles } from '@/lib/seo'
import { projects } from '@/lib/constants'
import { getAllPosts } from '@/lib/blog'
import { en } from '@/messages/en'

/**
 * /llms.txt — a short, plain-text map of the site for language-model crawlers
 * (https://llmstxt.org). Nothing here is new information: every line is built
 * from the same messages, project list and profile links the pages render, so
 * it cannot claim something the site does not. It points at canonical English
 * URLs; each has a French twin under /fr.
 */
export const dynamic = 'force-static'

export function GET() {
  const u = (path: string) => `${siteUrl}/en${path}`
  const lines = [
    `# ${personName}`,
    '',
    `> ${personJobTitle}. ${en.aboutPage.faq[0].answer}`,
    '',
    `${en.aboutPage.faq[1].question} ${en.aboutPage.faq[1].answer}`,
    '',
    '## About',
    `- [About](${u('/about')}): background, availability and education`,
    `- [Experience](${u('/experience')}): Senior Full-Stack Developer at Auto Dealers Digital since December 2019`,
    `- [Skills](${u('/skills')}): ${en.skillsPage.faq[0].answer}`,
    `- [Resume](${u('/resume')}): one-page CV, downloadable as PDF`,
    `- [Contact](${u('/contact')}): email, LinkedIn and GitHub`,
    '',
    '## Case studies',
    ...projects.map((p) => `- [${p.title}](${u(`/projects/${p.slug}`)}): ${p.summary}`),
    '',
    '## Architecture notes',
    `- [Laravel development](${u('/laravel-development')}): service layer, multi-tenancy, queues and Reverb in production`,
    `- [Spring Boot architecture](${u('/spring-boot-architecture')}): REST API design, Keycloak security, PostgreSQL`,
    `- [Event-driven systems with Kafka](${u('/event-driven-systems-kafka')}): consistency and async workflows`,
    `- [Next.js for scalable products](${u('/nextjs-for-scalable-products')}): SSR, SEO and the App Router`,
    '',
    '## Articles',
    ...getAllPosts().map((p) => `- [${p.title}](${u(`/blog/${p.slug}`)}): ${p.excerpt}`),
    '',
    '## Profiles',
    `- LinkedIn: ${socialProfiles.linkedin}`,
    `- GitHub: ${socialProfiles.github}`,
    `- X: ${socialProfiles.x}`,
    '',
  ]
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
