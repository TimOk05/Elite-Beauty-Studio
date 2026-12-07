# Elite Beauty Studio — design direction

Client EN-009-07, batch 009. Research and review date: 8 December 2026.

## Observed brand
Tim supplied two Instagram screenshots from @elitebeautybedford. The logo is a gold female profile with leaf forms, set on dusty mauve. Posts combine close-up nail and brow results, charcoal surfaces, gold detailing and a light-grey salon interior. The profile lists permanent make-up, nails, hair, pedicures and waxing. These observations refer to supplied material, not inferred brand rules.

Public sources: https://linktr.ee/elitebeautybedford and https://www.fresha.com/a/elite-beauty-salon-bedford-109-brickhill-drive-o4hl8fcp . Instagram messages cannot be read from the supplied private thread URL. No newer local conversation card or launch packet exists.

## Two directions
1. Dark gold: near-black background, gold rules and dense close-up imagery. Related to seasonal promotional artwork, but would over-emphasise one campaign and reduce the welcoming character of the studio.
2. Light editorial: warm white, dusty mauve surfaces, dark plum text and restrained antique-gold details. Large serif headlines, offset photographs and open service lists. Selected because it reflects the persistent logo and interior while giving the actual work room to be seen.

## System
- Background #faf7f5; surface #eee5e4; dark surface #30272c.
- Main text #30272c; secondary #66575d; accent #80602e; borders #d9cccb.
- Cormorant Garamond for editorial display; Manrope for body and controls. Locally hosted OFL fonts, fallback serif/sans-serif.
- Hero: clear Bedford location, large three-line headline, one primary appointment action and a composition of actual nail/brow work from the supplied screenshot. Small, visible preview designation.
- Sections: quiet service strip; six distinct service rows; contrasted booking chooser; offset work gallery; studio introduction and address; small footer.
- Movement: brief image hover and button transitions; no continuous animation. Respect reduced motion.
- Mobile: stacked hero with deliberately cropped photography, full-width appointment action, readable service rows, bottom booking shortcut that hides when dialogs are open.

## Content limits
Linktree says MK41 7QF; the supplied Instagram screenshot says MK41 7QE. Omit postcode everywhere until confirmed. Hair specialist is labelled Ana in Linktree and Anna in Instagram highlights: use the source's Ana in the booking route, record discrepancy. No prices, ratings, testimonials, availability, certifications or unsupported treatments.

## Image plan
Use the images supplied by Tim as contextual client materials. Frame the actual photographs without generating or retouching results. Final browser-rendered crops are separate JPEGs; the original screenshot is excluded from publication. The linked business avatar is only used at logo size. Preserve provenance in ASSETS.md. Public launch as an official site requires owner confirmation and original-resolution media.

## Visual acceptance
Reviewed hero and full-page screenshots at 390, 768 and 1440 pixels, plus mobile menu, booking chooser, enquiry form/preview and the enlarged gallery.

Corrected after review: source-feed edges leaking into photo frames on tablet; overly small supporting labels; upside-down brow photograph; browser focus leaving a modal at the last control; preview text initially scrolled to its end. Bounded crops now isolate each photograph, with no Instagram overlays, and the brow result is upright. Four final photographs together weigh 221,548 bytes (about 216 KiB); including the logo, imagery is 228,323 bytes.

Final observations: logo-derived mauve/gold palette; nails and brows clearly visible in hero and gallery; alternating service-list, dark booking band and photography sections; body text 16px, service descriptions/navigation 14px, inputs 16px and form labels 14px. Main, muted and accent text contrast on the page background: 13.56:1, 6.38:1 and 5.42:1. Hover button text is 8.77:1; focus indicator is 3.66:1. No continuous animation. Phone layout retains an accessible booking shortcut and readable form controls.

Evidence: system temporary directory `elite-beauty-studio-review`, files `hero-{390,768,1440}.png`, `page-{390,768,1440}.png`, `mobile-menu.png`, `mobile-booking.png`, `mobile-enquiry.png`, `mobile-enquiry-preview.png`, `gallery-detail.png`. See DEMO-HANDOFF.md for functional acceptance.
