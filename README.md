# Casastan website

The website of Casastan, a real estate advisory for private villas in Sicily and homes in Marbella.
Live at **https://casastan.com**

This repository is the place to make every change to the website. Edit the files here, not in Netlify or Wix.

## How it fits together

| Part | Where |
|---|---|
| Website files | This repository, in the `site` folder |
| Hosting, security certificate and inquiry form | Netlify |
| Domain name and DNS | Wix (domain only, the old Wix website is not used) |
| Statistics | Google Tag Manager and Google Analytics |

When Netlify is linked to this repository, each change saved to the `main` branch goes live automatically, usually within a minute or two. Until it is linked, upload the `site` folder in Netlify by hand.

## What to edit

| To change | Open |
|---|---|
| Homes for sale | `site/listings.js` |
| Text on the homepage | `site/index.html` |
| Articles | `site/insights/` |
| Privacy page | `site/privacy.html` |
| Colours, fonts and layout | `site/style.css` |
| Google tag | `site/google-tag.js` |
| Photos | `site/images/` |
| Links from old web addresses | `site/_redirects` |

The site is plain HTML, CSS and JavaScript. Nothing needs to be installed or built. To preview it, open `site/index.html` in a browser.

## Add a home (not in use now)

The website is currently a landing page without listings. If that changes, follow these steps.

1. Put the photos in `site/images/marbella/` or `site/images/verdura/`. Use simple names such as `villa-olivia-1.webp`, about 1,600 pixels wide.
2. In `site/listings.js`, add a block between the `[` and `]` of `MARBELLA` or `VERDURA`:

```js
{
  id: "villa-example",
  title: "Villa Example",
  area: "Nueva Andalucía, Marbella",
  price: "€3,500,000",
  beds: "5", baths: "5", built: "600", plot: "1,200",
  ref: "",
  photos: ["images/marbella/villa-example-1.webp", "images/marbella/villa-example-2.webp"],
  text: ["First paragraph.", "Second paragraph."]
},
```

3. Leave a field as `""` to hide it. An empty price shows "Price on request".

Sizes are in square metres, numbers only. A section of homes appears once it has at least one home. To remove a home, delete its block.

## Rules for changes

Please follow these, whether you are a person or an AI assistant.

- **Style:** keep the Casastan look. Royal blue `#0504aa` on white, Cormorant Garamond headings, Montserrat text, thin outlined buttons and the yurt logo.
- **Focus:** Sicily comes first, Marbella second.
- **Landing page:** the site presents Casastan and collects inquiries. It does not list individual homes. Add listings only if Assiya asks for them.
- **Marbella homes:** list only homes that Assiya supplies for this website. Do not bring back listings from the old Wix website.
- **Personal details:** do not add any about Assiya beyond what the site already says.
- **Contact:** visitors use the inquiry form. Do not publish an email address or phone number unless Assiya provides one for that purpose.
- **Photos:** use only photos that Assiya owns or has permission to use.
- **Verdura:** write "private villas at Verdura Resort, Sicily". Do not name the hotel group or its brands unless Assiya confirms written approval.
- **Facts:** do not invent prices, sizes, availability or testimonials.
- **Main address:** `https://casastan.com`, without "www".
- **New pages:** give each one a title and description, and add it to `site/sitemap.xml`.

## Keep private information out

Do not add owner names, exact property addresses, commissions, agency documents, passwords or client inquiries. Everything in the `site` folder is public on the website, and everything in a public repository can be read by anyone.

## Inquiry form

The form on the homepage is named `inquiry` and is handled by Netlify. Inquiries appear in Netlify under Forms. The email address that receives them is set there, not in these files. Keep the form's `name`, `data-netlify` and `form-name` values as they are, or inquiries will stop arriving.

## Google tag

The container ID is at the top of `site/google-tag.js`. Google loads only after a visitor accepts cookies. An inquiry sent by that visitor is recorded as `generate_lead`.
