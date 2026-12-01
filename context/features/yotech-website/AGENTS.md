# Yo/Tech company website

## Context
Yo/Tech sells cloud, DevSecOps and cybersecurity services to enterprises and the public sector.
Visitors are IT managers, procurement officers, CTOs and engineers. Most come to judge whether Yo/Tech is a fit before they talk to anyone.
The journeys are mapped in `src/stories/journeys/yotech.journeys.ts` (Storybook: Flows/User Journey Map).

## Journeys
| Journey | Who | Steps | Unhappy branches |
| --- | --- | --- | --- |
| Book a discovery workshop | IT manager | Home → Services → Workshop form → Pick a date → Booked | Form errors, no slots left, invite bounced |
| Download the company profile | Procurement officer | Home → Email gate → Verify email → Download | Free-mail rejected, link expired, download failed |
| Read a case study, then contact sales | CTO | Home → Work → Case study → Contact sales → Message sent | No matching cases, case not found, send failed |
| Apply for a job | Engineer | Careers → Role detail → Application → Upload CV → Applied | Role closed, file too large, already applied |

## Rules
- MUST build the home page with the [`company-profile`](../../patterns/company-profile.dsds.yaml) pattern
- IF a form rejects a value THEN MUST keep everything the user typed and say how to fix it (for example Use your work email)
- IF a send or download fails THEN MUST offer a retry that keeps the user's draft or saved link
- Every unhappy branch above MUST have a recovery action. Its label is in the journey data (`recoverLabel`)
- Business rules in the journey data, such as the email link expiring after 24 hours and CVs up to 10 MB as PDF, need a person to confirm before you build them. NEEDS CLARIFICATION

## Components
- [`textfield`](../../components/textfield.dsds.yaml) for name, work email, company, message
- [`select`](../../components/select.dsds.yaml) or [`radiogroup`](../../components/radiogroup.dsds.yaml) for topic
- [`button`](../../components/button.dsds.yaml), [`link`](../../components/link.dsds.yaml)
- [`card`](../../components/card.dsds.yaml) for services, cases and roles; [`badge`](../../components/badge.dsds.yaml) for tags and role status
- [`progressbar`](../../components/progressbar.dsds.yaml) for downloads and CV upload
- Date picker and file upload: no component yet. MUST propose one before building

## Content
- NEEDS CLARIFICATION: the agreed words for workshop, profile, case study and role

## Edge cases
- No data: a list filter with no results shows why and a Clear filter action
- Error: every failure keeps the user's input
- Loading: Button with `isPending` while sending
- Text or numbers that are too long: run the `break-ui` skill on new cards and forms

## Files
- Template: `src/templates/CompanyProfile/`
- Journeys: `src/stories/journeys/yotech.journeys.ts`
