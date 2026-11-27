# Backlog

## Product drift

This is a useful drift, not a distraction. The product moves from "AI CV translator" toward "market intelligence and career adaptation for Brazilians abroad."

The core promise stays the same: help Brazilians translate experience, expectations and decisions into the hiring logic of Dublin, London, Berlin and other destination markets.

## Phase 1: vacancy powered CV adaptation

### 1. Job post analyzer

Status: started

User story: As a Brazilian applying abroad, I paste a real vacancy and get a plain Portuguese read of what the role really asks, what keywords matter, what gaps are honest, and how my Brazilian experience can be positioned.

Scope:
- Paste full job description.
- Select country.
- Add target role.
- Add optional personal context.
- Output a practical analysis in Portuguese.
- Flag visa or sponsorship signals without giving legal advice.
- Suggest CV bullets and interview angles.

Success metric:
- User understands in under 2 minutes if the vacancy is worth adapting their CV for.

### 2. CV to vacancy fit

Status: next

User story: As a candidate, I paste my CV and one job post, then receive a ranked fit analysis and rewritten bullets tailored to that vacancy.

Scope:
- Compare CV to job post.
- Detect missing keywords.
- Separate real gaps from wording gaps.
- Suggest honest bullet rewrites.
- Produce a short cover note.

### 3. Weekly market radar

Status: planned

User story: As an admin, I see what types of roles appear frequently for Brazilians in each destination so the site can produce useful content without manual research every week.

Scope:
- Track public job signals by city and role family.
- Summarize recurring requirements in Brazilian Portuguese.
- Store source, date, country, role and keywords.
- Avoid scraping sources that forbid it.

Initial sources:
- Greenhouse public boards.
- Lever public boards.
- Government and public employment portals where allowed.
- Company career pages with RSS or public APIs.
- Manual admin upload for job descriptions.

### 4. City briefs

Status: planned

User story: As a Brazilian planning to move, I can read a short updated brief for Dublin, London or Berlin explaining hiring trends, visa signals, salary pressure, language expectations and common mistakes.

Scope:
- One brief per city.
- Updated weekly or monthly.
- Written in Brazilian Portuguese.
- Clear disclaimer: guidance, not guarantee.

### 5. Content automation

Status: planned

User story: As the site owner, I can generate SEO drafts from repeated market signals instead of inventing content from scratch.

Content formats:
- "Como adaptar seu CV para vagas de customer support em Dublin"
- "O que vagas em Londres querem dizer quando pedem sponsorship"
- "Palavras que aparecem em vagas de product designer em Berlin"
- "Checklist antes de aplicar para uma vaga em inglês"

Rules:
- Do not publish automatically without review.
- Keep claims bounded.
- Do not imply employment guarantee.
- Keep public content useful even before the user buys credits.

## Phase 2: reviewer marketplace

### 6. Reviewer application preview

Status: done enough for beta

User story: As someone applying to be a reviewer, I can see how my public profile will appear before submitting.

Next improvements:
- Add reviewer categories: HR, recruiter, career coach, hiring manager, immigration adjacent, not legal advice.
- Add proof fields.
- Add admin approval flow.

### 7. Reviewer directory

Status: coming soon

User story: As a candidate, I can hire a human reviewer when I want a second opinion beyond AI.

Scope:
- Public directory.
- Country and role filters.
- Clear "em breve teremos" state until the database is real.
- No fake people.

## Phase 3: data and admin

### 8. Market signal database

Status: planned

Tables or collections:
- sources
- job_posts
- extracted_requirements
- role_families
- cities
- weekly_briefs
- content_drafts
- reviewer_profiles

### 9. Admin review workflow

Status: planned

Admin can:
- Add or approve sources.
- Review extracted job signals.
- Generate a city brief.
- Approve content before publishing.
- Mark stale content.

## Open questions

- Which first role family matters most: customer support, hospitality, tech, design, data, healthcare or admin?
- Should the first city focus stay Dublin or cover Dublin, London and Berlin equally?
- Should credits be spent on analysis only, or should short previews be free?
- Should vacancies be user pasted first, then automated later?
