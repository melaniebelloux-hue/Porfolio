# Case 04 · 6 min read

# Designing inside someone *else's* system

*A private community platform for Fortune 500 climate signatories — built on vendor software we didn't control, for a client that expected Amazon-level polish.*

---

**Roles** · Product Designer (team of 2 + lead)  
**Team** · MediaMonks · Teleion · Axero · TCP/Amazon  
**Year** · 2023  
**Format** · Web platform · Enterprise B2B  

*417* signatories · *902* users · *29* avg connections per user

---

## — Context

The Climate Pledge is an Amazon-led initiative asking large companies to commit to net-zero carbon by 2040 — ten years ahead of the Paris Agreement. Passport was TCP's private community platform for those signatories: a space to interact, share progress, and collaborate on joint climate action.

The platform ran on Axero — a third-party enterprise social tool we inherited, not chose. Our job was to make it feel like TCP built it themselves, while working within what the system would allow.

---

## — Act 01: Before designing anything, we audited what was broken

The platform was live but underperforming. Before touching a single screen, we ran a full accessibility audit against WCAG 2.2 AA across two production templates — mapping every issue by severity and WCAG criterion.

<!-- IMG: accessibility-audit_climate-pledge_v3.png — el audit completo con los 16 issues anotados en las dos pantallas -->

16 issues. Some critical — blocking users with assistive technology entirely. The search field had a contrast ratio of 1.4:1 against WCAG's required 4.5:1. The wall's input field used a placeholder as its only accessible label — one that disappears on focus. The 11-item left nav had no skip-to-content link, forcing keyboard users to tab through the entire navigation before reaching content.

Each issue had a specific conformity criterion, a severity level, and a concrete fix recommendation. That document became the baseline for every conversation with Teleion: not *"there are accessibility problems"* but *"SC 1.4.3 fails here, the fix is this, it needs to resolve before we design on top of it."*

In the US, WCAG compliance carries legal liability under the ADA. For an Amazon initiative, zero tolerance wasn't a preference — it was a requirement. So we integrated accessibility analysis into the workflow from that point on: every new component went through contrast checks, focus state review, screen reader label verification, and keyboard navigability before handoff. Not as a final check — as part of the design.

We ran the same audit methodology on the navigation — mapping the full sitemap to identify where the structure was failing users.

<!-- IMG: Sitemap_audit.png — el Figma con los nodos rosa distribuidos por la arquitectura -->

---

## — Act 02: What the navigation audit revealed

Three structural problems ran through the entire platform.

**No hierarchy.** The homepage used a left navigation that competed with the primary nav, hiding content instead of surfacing it. Important sections weren't visible at first glance.

**No orientation.** Active states never updated as users moved through sections. Breadcrumbs existed but were broken — linking to wrong pages, showing incorrect paths, or leading to dead ends with no way back.

**No consistent user paths.** Cross-linking produced unexpected results. Search returned results without context for where they lived in the site.

To make the problem concrete for TCP, we mapped a user journey. John, a sustainability manager at Cabify, arrives looking for decarbonization content. He tries search — dead end. He tries Forums — breadcrumbs take him somewhere wrong, the left nav still says he's on the Wall, no footer to reorient. Two attempts, two dead ends, zero friction from the content itself.

<!-- IMG: TCP_FINAL_10.pdf y TCP_FINAL_11.pdf — el journey de John con las anotaciones de navegación (exportar como imagen a buena resolución) -->

The behavioral data confirmed it. The most-used actions were login, view, and update profile — passive behaviors. Start a discussion, explore forums, post content: barely used. The navigation was actively suppressing the community behaviors the platform existed to create.

---

## — Act 03: Designing within constraints

We established a two-layer working process.

**Asynchronous:** continuous audits submitted to Teleion. Each item came back as yes, no, or partial — possible with workarounds, possible with custom dev, or hardcoded and untouchable.

**Fortnightly:** a meeting with all four parties — MediaMonks, Teleion, Axero, TCP — to make constraints visible to the client. If something couldn't be done, Amazon needed to know so they could decide whether to push the vendor or accept the limitation.

Before exploring any solution, the first question was always: *can this actually be built inside this system?*

**The navigation restructure** reorganized the primary nav into six sections with explicit hierarchy, content mapping, and redirect logic. The secondary navigation was designed in two role states — admin and non-admin — because the platform needed to surface different actions for each without adding navigation complexity.

<!-- IMG: TCP_FINAL_26.png — Primary Navigation proposal con los 6 pilares y la jerarquía documentada -->

<!-- IMG: Secondary_Navigation.png y Secondary_Navigation-1.png — los dos estados admin / non-admin side by side -->

Breadcrumbs were removed entirely. They weren't working and Axero's constraints made them unreliable to fix. We designed the hierarchy to be clear enough that users didn't need them. Sometimes the right intervention is subtractive.

**Component documentation** followed the same principle of precision. With three external teams involved, any ambiguity in handoff became an incorrect implementation that took weeks to correct. Every component delivered to Teleion included: behavioral specs per breakpoint, conditional logic rules, motion references with timing and easing, and all states and variants for desktop and mobile.

<!-- IMG: Description.pdf + Elements.pdf + Interactions.pdf + Variants___States_-_Desktop.pdf + Variants___States_-_Mobile.pdf — la documentación del componente Related Stories, idealmente mostrada como una secuencia de 2-3 imágenes representativas -->

---

## — The result

<!-- IMG: 1920_Homepage.png, 1920_Discover.png, 1920_Sub_space_page.png — las tres pantallas finales del producto en producción -->

Passport launched in May 2023. The full navigation restructure required custom Axero development and moved to the roadmap as a phased implementation. What shipped was the set of improvements possible within the system: active navigation states that correctly reflected where users were, footer present across all pages, TCP brand identity consistently applied, and accessibility issues resolved before go-live.

*417* signatories · *45.56%* active in the first month · *97.4%* organic connections · *1.9 days* avg support response time

<!-- IMG: Group_1.png — el dashboard de métricas con los números de lanzamiento -->

---

## — What I learned

**Accessibility is a design constraint, not a QA step.**  
Running WCAG analysis before designing — not after — meant compliance was structural. When legal stakes are real, retrofitting isn't an option.

**Documentation is design when you don't control implementation.**  
The level of specificity required wasn't overhead — it was the only way to get consistent results from external teams with no context on TCP's standards.

**Sometimes the right call is to remove, not fix.**  
Breadcrumbs that misdirect users are worse than no breadcrumbs. Designing clearly enough that orientation cues become unnecessary is a harder problem than patching what's broken.

---

## — Notas de implementación para la IA

### Estructura del caso
Este caso sigue la misma estructura narrativa que los otros casos del portfolio (Tenpo, Interbanking): introducción con métricas clave, tres actos con tensión narrativa, resultado con números, learnings en formato de titulares en negrita seguidos de una línea de desarrollo.

### Tono y estilo
- Mismo tono editorial que el resto del portfolio: frases cortas, uso de itálicas para énfasis, números destacados con asteriscos
- Las frases de cierre de cada learning son memorables y directas
- No usar bullet points excepto donde ya aparecen en el texto

### Imágenes — orden y ubicación
Cada comentario `<!-- IMG: -->` indica exactamente dónde va cada imagen dentro del flujo del texto. Las imágenes no van todas juntas al final — van intercaladas dentro de la narrativa, inmediatamente después del párrafo que las referencia.

### Archivos de imagen disponibles
Los siguientes archivos están disponibles para implementar:

1. `accessibility-audit_climate-pledge_v3.png` — audit completo, va en Act 01
2. `Sitemap_audit.png` — audit de navegación, va al final de Act 01
3. `TCP_FINAL_10.pdf` y `TCP_FINAL_11.pdf` — journey de John (exportar como imagen), van en Act 02
4. `TCP_FINAL_26.png` — Primary Navigation proposal, va en Act 03
5. `Secondary_Navigation.png` y `Secondary_Navigation-1.png` — estados admin/non-admin, van en Act 03
6. `Description.pdf`, `Elements.pdf`, `Interactions.pdf`, `Variants___States_-_Desktop.pdf`, `Variants___States_-_Mobile.pdf` — documentación de componente, van en Act 03
7. `1920_Homepage.png`, `1920_Discover.png`, `1920_Sub_space_page.png` — pantallas finales, van al inicio de la sección resultado
8. `Group_1.png` — dashboard de métricas, va al final de la sección resultado

### Métricas clave para destacar visualmente (mismo tratamiento que otros casos)
- *417* signatories
- *45.56%* active in the first month
- *97.4%* organic connections
- *1.9 days* avg support response time
- *16* accessibility issues mapped before design started
- *902* total users
- *29* avg connections per user
