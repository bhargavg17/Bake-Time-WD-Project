# Bake Time — Delight in Every Bite

A lightweight, responsive static website for Bake Time, a home-based bakery and gifting business in Palghar, Maharashtra. Built with HTML, CSS and vanilla JavaScript for GitHub Pages.

## Preview locally

Open `index.html` directly in a browser, or run a local static server from this folder (for example `python3 -m http.server 8000`) and visit `http://localhost:8000`. No build step or dependencies are required. The page does not send form data until a service endpoint is configured.

## Add the owner's photographs and logo

The owner's logo and 18 product photographs have been added to the project and wired into the page. Images use local relative paths and `loading="lazy"` except for the hero image. Replace or add photos in the category folders below and update the matching `src` in `index.html` if filenames change.

```text
assets/
  logo/           # logo.png
  cakes/          # hero.jpg, about.jpg, custom-cake-01.jpg, custom-cake-02.jpg
  bento-cakes/    # bento-01.jpg, bento-02.jpg, bento-03.jpg
  donuts/         # donut-01.jpg, donut-02.jpg, donut-03.jpg
  cheesecakes/    # cheesecake-01.jpg, cheesecake-02.jpg
  bouquets/       # flower-bouquet.jpg, gift-combination.jpg
  cookies/
  brownies/
  bomboloni/
  chocolates/
  reviews/        # only add genuine, approved customer testimonials
```

The supplied logo is displayed in the header and footer. The remaining category photos (cookies, brownies, bomboloni and chocolates) are in their respective folders and shown in the menu cards.

### Photographs still needed

- A separate chocolate bouquet photo, if available (the provided flower bouquet photo includes chocolates)
- Genuine customer reviews only if the owner supplies and approves them

## Enquiry form setup

The order section embeds the owner's Formspace form. Its inline embed is in `index.html` as a `data-formspace` element, with Formspace's `embed.js` loaded once. Formspace handles the form fields and submissions; no webhook URL or endpoint config is needed for this embed.

To manage it, edit and publish the form in Formspace. Keep its published URL in the `data-formspace` attribute in `index.html`. In Formspace's Publish tab, choose an access mode that lets customers submit; for a public ordering form, use **Anyone with the link**. Enable email notifications there if the owner wants an email for each response. Review submitted enquiries in the form's Submissions view. [Formspace publishing and embed guide](https://docs.formspace.com/guides/publishing-and-sharing/)

`config/form-config.js` is not used by this Formspace embed and can be ignored.

The form asks for a 40% advance and the remaining 60% at pickup or delivery; it does not take payment. The cancellation text is labeled as proposed and must be approved by the owner before being treated as final policy.

## GitHub Pages deployment

1. Create a GitHub repository and add this project at its root (the `index.html` file must be at the published root).
2. Commit and push the files.
3. In the repository, open **Settings → Pages**. Choose **Deploy from a branch**, select the default branch and `/(root)`, then save.
4. GitHub Pages will show the published URL after its first deployment. All site and asset links are relative, so the project also works as a repository subpath site.
5. Visit the published URL on desktop and mobile. Check the image paths, Instagram link and embedded form.

## Business details represented

- Freshly made at home; custom cakes; quality ingredients; personalised gifts and cake/chocolate/flower combinations.
- Pickup is free. Delivery charges vary by order and distance, and availability is confirmed with the owner.
- Orders should be placed 1–2 days ahead. No fabricated opening hours, phone number, founder name, reviews or unconfirmed prices are shown.
- Confirmed starting prices are displayed; other catalogue items say “Enquire”.

## Design and implementation

The visual system uses a deep navy base, restrained warm-gold details, cream backgrounds and Lora / Source Sans 3 typography, following the supplied Bake Time logo and brand direction. The galleries use the owner's photographs. Vanilla JavaScript powers responsive navigation, a one-card-at-a-time product carousel, catalogue and gallery filters, subtle scroll reveals, and active-section navigation. Formspace handles order form behavior.
