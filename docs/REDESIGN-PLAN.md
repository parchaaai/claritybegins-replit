# ClarityBegins 2.0: page-by-page redesign plan

## What the founder wants people to feel
There are far more careers than you've been told about. Choosing one at the right time matters, because a degree is four years of your life and a big investment for your family, and the goal is work you want to wake up for. Mentors, people who have already done the job, are the cherry on top of every page.

## What exists today (claritybegins.com, mapped 19 Dec 2026)
| Current page | What it does | Where it goes in 2.0 |
|---|---|---|
| `/` Home | "The map before the commitment", Compass + 145+ paths + mentors, audiences, schools, early access, FAQ | **Home** (this PR) |
| `/compass`, `/assessment`, `/compass/take` | Free 15-question Compass and paid Deep Dive | **Take the test** |
| `/paths` | Career paths database, stream comparison, search | **World of Careers** (explore all, same field, pivots, compare) |
| `/professionals` | Deep Dive, resume and LinkedIn sprints for working people | Folds into World of Careers (pivots) and Mentors |
| (none) | | **Try a Career** (new: immersive tasks across fields) |
| `/for-schools`, `/pricing` | School programs; individual pricing | **Schools & Colleges: pick a plan** |
| `/mentors` | Mentor directory + "become a mentor" | **Mentors** (why learn from someone who did it, why become one) |
| `/about` | Story, beliefs, trust | **Why ClarityBegins** |
| `/early-access`, `/contact`, `/faq`, `/blog`, `/privacy-policy` | Supporting | Keep, restyle last |

## Order of work (one PR per page)
1. Home
2. Take the test
3. World of Careers (with compare)
4. Try a Career
5. Schools & Colleges plans
6. Mentors
7. Why ClarityBegins
8. Supporting pages

## Rules every page follows
- Premium, playful, bright. Soft gradients, no decorative grid backgrounds, no dark or tech-premium look.
- Exploration first. Primary CTA: "Explore My Options".
- No salaries, ₹ figures or statistics without a named source.
- Every page points to mentors and explains why hearing from someone who has done it matters.
- The career count lives in `app/site.ts` (`CAREER_COUNT`) so it changes in one place.
