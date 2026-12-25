import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

import { PROFILE, PROJECTS, PROJECT_CATEGORIES, SKILLS, EXPERIENCES } from '../src/data/portfolio.js'
import { isRouteHash, isSectionAnchor, getSectionId, parseRoute } from '../src/lib/routing.js'
import { getWeb3FormsKey, validateContactForm } from '../src/lib/contact.js'

const ROOT = process.cwd()

function readText(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8')
}

test('routing helpers strictly separate hash routes from section IDs', () => {
  assert.equal(isRouteHash('#/'), true)
  assert.equal(isRouteHash('#/resume'), true)
  assert.equal(isRouteHash('#projects'), false)

  assert.equal(isSectionAnchor('#projects'), true)
  assert.equal(isSectionAnchor('#about'), true)
  assert.equal(isSectionAnchor('#/'), false)
  assert.equal(isSectionAnchor('#/resume'), false)
  assert.equal(isSectionAnchor('#'), false)

  assert.equal(getSectionId('#projects'), 'projects')
  assert.equal(getSectionId('#/resume'), null)
  assert.equal(getSectionId('#/'), null)

  assert.equal(parseRoute('#/resume'), '/resume')
  assert.equal(parseRoute('#/'), '/')
  assert.equal(parseRoute('#projects'), '/')
  assert.equal(parseRoute(''), '/')
})

test('contact validation and missing-key fallback behave safely', () => {
  assert.equal(getWeb3FormsKey(''), null)
  assert.equal(getWeb3FormsKey('YOUR_ACCESS_KEY_HERE'), null)
  assert.equal(getWeb3FormsKey('your_web3forms_access_key_here'), null)
  assert.equal(getWeb3FormsKey('abc-123-key'), 'abc-123-key')

  const emptyErrors = validateContactForm({ name: '', email: '', message: '' })
  assert.ok(emptyErrors.name)
  assert.ok(emptyErrors.email)
  assert.ok(emptyErrors.message)

  const badEmailErrors = validateContactForm({
    name: 'Alex',
    email: 'not-an-email',
    message: 'Hello, reaching out about a role.',
  })
  assert.equal(badEmailErrors.name, undefined)
  assert.ok(badEmailErrors.email)
  assert.equal(badEmailErrors.message, undefined)

  const validErrors = validateContactForm({
    name: 'Alex',
    email: 'alex@example.com',
    message: 'Hello Harsh, we would love to chat about a role.',
  })
  assert.deepEqual(validErrors, {})
})

test('project URLs are verified repos or explicit private state (no placeholder github.com)', () => {
  const validCategories = new Set(PROJECT_CATEGORIES.map((c) => c.id))
  for (const project of PROJECTS) {
    assert.ok(validCategories.has(project.category), `Invalid category for ${project.id}`)
    assert.ok(project.problem.length > 10, `Missing problem statement for ${project.id}`)
    assert.ok(project.contribution.length > 10, `Missing contribution for ${project.id}`)
    assert.ok(project.outcome.length > 10, `Missing outcome for ${project.id}`)

    if (project.github) {
      assert.notEqual(project.github, 'https://github.com', `Placeholder github link on ${project.id}`)
      assert.match(project.github, /^https:\/\/github\.com\/itsJ0ker\/[A-Za-z0-9._-]+$/)
      assert.ok(
        !project.github.toLowerCase().includes('smart-attendance'),
        'Must not link unrelated smart-attendance repo'
      )
    }
  }

  const rena = PROJECTS.find((p) => p.id === 'renaissance-ecosystem')
  assert.equal(rena.github, 'https://github.com/itsJ0ker/rena26')

  const antechos = PROJECTS.find((p) => p.id === 'antechos-india')
  assert.equal(antechos.github, 'https://github.com/itsJ0ker/Antechos-demo')

  const exam = PROJECTS.find((p) => p.id === 'exam-saas')
  assert.equal(exam.github, '')
  assert.equal(exam.githubLabel, 'Source private')

  const speech = PROJECTS.find((p) => p.id === 'speech-to-llm')
  assert.equal(speech.github, '')
  assert.equal(speech.githubLabel, 'Source private')
})

test('no outdated student, dropped Japanese diploma, or unsupported claims in source', () => {
  const bannedPatterns = [
    /BCA Student/i,
    /Japanese/i,
    /East Asian/i,
    /University of Delhi/i,
    /zero downtime/i,
    /sub-2/i,
    /<2s/i,
    /99\.98%/i,
    /4\+ AI PROJECTS/i,
    /2\+ YEARS DEV/i,
    /catches runtime bugs/i,
  ]

  const filesToScan = [
    'index.html',
    'README.md',
    'src/App.jsx',
    'src/data/portfolio.js',
    'src/components/HeroSection.jsx',
    'src/components/AboutSection.jsx',
    'src/components/ProjectsSection.jsx',
    'src/components/TechStackSection.jsx',
    'src/components/ExperienceSection.jsx',
    'src/components/InteractiveTerminal.jsx',
    'src/components/ContactSection.jsx',
    'src/components/Navbar.jsx',
    'src/components/CinematicFooter.jsx',
    'src/components/ResumePage.jsx',
  ]

  for (const file of filesToScan) {
    const content = readText(file)
    for (const pattern of bannedPatterns) {
      assert.doesNotMatch(content, pattern, `Banned pattern ${pattern} found in ${file}`)
    }
  }
})

test('skills use honest tiers and TypeScript describes static checking', () => {
  const validTiers = new Set(['Used in Projects', 'Learning'])
  for (const skill of SKILLS) {
    assert.ok(validTiers.has(skill.tier), `Unexpected tier on ${skill.name}`)
    assert.ok(Array.isArray(skill.evidence) && skill.evidence.length > 0)
  }

  const ts = SKILLS.find((s) => s.name === 'TypeScript')
  assert.ok(ts)
  assert.match(ts.description, /static type/i)
})

test('SEO metadata, README clone URL, and experience positioning are accurate', () => {
  const html = readText('index.html')
  assert.match(html, /<title>Harsh \| Full-Stack Developer &amp; Applied AI \| Portfolio<\/title>/)
  assert.match(html, /<link rel="canonical" href="https:\/\/iharsh\.dev\/" \/>/)
  assert.match(html, /property="og:url" content="https:\/\/iharsh\.dev\/"/)

  const readme = readText('README.md')
  assert.match(readme, /https:\/\/github\.com\/itsJ0ker\/iharsh\.dev\.git/)
  assert.doesNotMatch(readme, /itsJ0ker\/myportfolio\.git/)

  assert.equal(PROFILE.education.status, 'Completed (2026)')
  assert.ok(EXPERIENCES.some((e) => e.type === 'Freelance'))
  assert.ok(fs.existsSync(path.join(ROOT, 'public/robots.txt')))
  assert.ok(fs.existsSync(path.join(ROOT, 'public/sitemap.xml')))
  assert.ok(fs.existsSync(path.join(ROOT, 'public/resume.pdf')))
})
