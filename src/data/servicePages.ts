export type ServicePageImage = {
  src: string;
  alt: string;
  caption: string;
  fit?: "cover" | "contain";
};

export type ServicePageSection = {
  heading: string;
  paragraphs: string[];
  items?: { title: string; description: string }[];
};

export type ServicePage = {
  slug: string;
  title: string;
  navTitle: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  h1: string;
  intro: string;
  serviceType: string;
  highlights: string[];
  sections: ServicePageSection[];
  images: ServicePageImage[];
  relatedSlugs: string[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "printing-services",
    title: "Printing Services",
    navTitle: "Printing Services",
    metaTitle: "Printing Services in Laxmi Nagar, Delhi",
    metaDescription:
      "Printing services in Laxmi Nagar, New Delhi. Guruji Prints handles flyers, brochures, business cards, invitation cards, binding and custom print jobs.",
    kicker: "Printing Services",
    h1: "Printing Services in Laxmi Nagar, New Delhi",
    intro:
      "Guruji Prints provides professional printing services for businesses, publishers, schools, colleges and individuals in Laxmi Nagar and across Delhi. From a short run of business cards to a complete book or catalogue order, we manage the job from artwork check to finishing and delivery.",
    serviceType: "Printing services",
    highlights: [
      "Commercial and custom printing",
      "Premium paper stocks and finishes",
      "Quality checks before delivery",
    ],
    sections: [
      {
        heading: "Professional printing for every requirement",
        paragraphs: [
          "Every print job has its own size, paper and finish. We help you choose the right specification, check your artwork, and print the final piece with clear text, accurate colour and neat finishing.",
          "Our printing work covers business stationery, marketing material, books, catalogues and custom jobs. We work with established organisations as well as first-time customers, and keep the process simple from enquiry to delivery.",
        ],
        items: [
          {
            title: "Business cards and stationery",
            description:
              "Standard and premium visiting cards, letterheads, envelopes and office stationery on quality paper stock.",
          },
          {
            title: "Flyers and pamphlets",
            description:
              "Promotional flyers, event flyers, leaflets and door hangers for campaigns and local promotions.",
          },
          {
            title: "Brochures",
            description:
              "Bi-fold and tri-fold brochures with clean layouts, premium paper stocks and options such as die-cutting and foil stamping.",
          },
          {
            title: "Invitation cards",
            description:
              "Wedding, engagement and reception cards with custom design, fine papers and premium finishes.",
          },
          {
            title: "Educational material",
            description:
              "Textbooks, workbooks, study material, certificates, diplomas and school stationery for institutions.",
          },
          {
            title: "Question papers and binding",
            description:
              "Secure question paper typesetting and printing, plus spiral, wiro and book binding for reports and manuals.",
          },
        ],
      },
      {
        heading: "Paper stocks, finishes and binding",
        paragraphs: [
          "The right finish can change how a printed piece feels in the hand. Choose from premium paper stocks, foil stamping, spot UV coating, embossing and die-cut options for business cards, brochures, invitations and packaging.",
          "We also offer practical binding options for multi-page work. Reports, theses, project files and manuals can be spiral or wiro bound, while books can be perfect bound, case bound or saddle stitched.",
        ],
        items: [
          {
            title: "Foil stamping",
            description:
              "A metallic finish that adds contrast to covers, cards and invitation text.",
          },
          {
            title: "Spot UV coating",
            description:
              "A raised, glossy finish used on selected areas of a printed card or cover.",
          },
          {
            title: "Embossing",
            description:
              "A raised impression that gives logos, titles and motifs a tactile finish.",
          },
          {
            title: "Die-cut options",
            description:
              "Custom shapes and cut-outs for brochures, cards, packaging and invitations.",
          },
          {
            title: "Premium paper stocks",
            description:
              "A choice of weights and textures for a more durable, better-looking final piece.",
          },
          {
            title: "Spiral and wiro binding",
            description:
              "Neat, durable binding for reports, theses, project files, manuals and books.",
          },
        ],
      },
      {
        heading: "Printing services in Laxmi Nagar, Delhi",
        paragraphs: [
          "Our studio is at Arora's Ground Floor, GRD Nagar, Laxmi Nagar, behind Apollo Pharmacy, Delhi-110092. We are open Monday to Saturday, 9:00 AM to 7:00 PM, and Sunday visits are available by appointment.",
          "You can share your requirement on call, WhatsApp, email or through our quote form. Send print-ready artwork if you have it, or tell us what you need designed and we will guide you through the options. Most orders are completed within 3 to 5 business days, and rush jobs can be discussed on request.",
        ],
      },
    ],
    images: [
      {
        src: "/images/visiting-cards-guruji-prints.jpg",
        alt: "Guruji Prints visiting card designed and printed in Laxmi Nagar, New Delhi",
        caption: "Visiting card design and printing",
      },
      {
        src: "/images/brochure.jpg",
        alt: "Tri-fold brochure printed by Guruji Prints",
        caption: "Tri-fold brochure",
      },
      {
        src: "/images/books-3d/book-modern-dictionary-of-thoughts.webp",
        alt: "Modern Dictionary of Thoughts book printed by Guruji Prints",
        caption: "Book printing and binding",
        fit: "contain",
      },
    ],
    relatedSlugs: [
      "graphic-designing-services",
      "book-printing-and-production",
      "catalogue-and-magazine-printing",
    ],
  },
  {
    slug: "graphic-designing-services",
    title: "Graphic Designing Services",
    navTitle: "Graphic Designing Services",
    metaTitle: "Graphic Designing Services in Delhi",
    metaDescription:
      "Graphic designing services in Laxmi Nagar, New Delhi. Guruji Prints designs book covers, brochures, catalogues, packaging, logos and brand identities.",
    kicker: "Graphic Designing Services",
    h1: "Graphic Designing Services in Laxmi Nagar, Delhi",
    intro:
      "Our in-house creative team turns ideas into clear, print-ready visuals. Guruji Prints offers graphic design for books, catalogues, brochures, packaging, business stationery and complete brand identities.",
    serviceType: "Graphic designing services",
    highlights: [
      "In-house creative design team",
      "Print-ready artwork and layouts",
      "Branding, packaging and stationery",
    ],
    sections: [
      {
        heading: "Design for print and digital",
        paragraphs: [
          "Good design makes a message easier to read and a brand easier to remember. We create layouts that suit the final medium, whether it is a printed book cover, a product catalogue, a business card or a social media graphic.",
          "Our design work follows a simple process: understand the brief, explore concepts, refine the selected direction, and prepare the final files for print or digital use. The same team can handle both the design and the printing, so your artwork moves smoothly into production.",
        ],
        items: [
          {
            title: "Logo and visual identity",
            description:
              "A clear logo and visual system that can be used across print and digital material.",
          },
          {
            title: "Book cover design",
            description:
              "Front covers, back covers and spines designed to work as one complete book jacket.",
          },
          {
            title: "Brochure and catalogue design",
            description:
              "Organised layouts, strong typography and clear product presentation for print.",
          },
          {
            title: "Packaging design",
            description:
              "Product boxes, retail packaging and custom boxes designed to protect and present your product.",
          },
          {
            title: "Business cards and stationery",
            description:
              "Visiting cards, letterheads, envelopes and office stationery built around your brand.",
          },
          {
            title: "Social media and presentations",
            description:
              "Digital graphics, presentation decks and campaign creative for online communication.",
          },
        ],
      },
      {
        heading: "From concept to print-ready files",
        paragraphs: [
          "A design file must do more than look good on screen. We check image resolution, colour settings, text spacing and page structure before sending artwork to print. This reduces surprises at the proofing and production stage.",
          "Whether you start with a rough idea, a written brief or finished copy, we can build the layout, set the typography, edit images and deliver print-ready files in the formats your printer needs.",
        ],
        items: [
          {
            title: "Requirement discussion",
            description:
              "We review your goals, audience, content and production requirements before starting.",
          },
          {
            title: "Design concepts",
            description:
              "Initial directions and mockups so you can see how the finished piece will look.",
          },
          {
            title: "Revisions and approval",
            description:
              "We refine the chosen concept until the details are right for your brand.",
          },
          {
            title: "Editorial design",
            description:
              "Structured page layouts for books, magazines, catalogues and multi-page publications.",
          },
          {
            title: "Layout and typography",
            description:
              "Readable text, consistent headings and a clear visual hierarchy across every page.",
          },
          {
            title: "Photo editing and print-ready files",
            description:
              "Image preparation and final artwork files checked for print production.",
          },
        ],
      },
      {
        heading: "Branding and corporate stationery",
        paragraphs: [
          "A consistent brand shows up in every small detail: the visiting card you hand over, the letterhead you send, the carry bag a customer takes home. We design and print coordinated branding material so each piece looks like it belongs to the same business.",
          "Our corporate branding work includes letterheads, envelopes, notebooks, pens, carry bags and other stationery items. We can also prepare brand guidelines to help your team use the logo, colours and type consistently.",
        ],
        items: [
          {
            title: "Letterheads and envelopes",
            description:
              "Clean, professional stationery for daily business correspondence.",
          },
          {
            title: "Brand guidelines",
            description:
              "Simple rules for using your logo, colours, typography and layouts.",
          },
          {
            title: "Brand merchandise",
            description:
              "Branded notebooks, pens and other items for clients, events and offices.",
          },
          {
            title: "Corporate gifts",
            description:
              "Custom printed gifts and packaging that carry your brand identity.",
          },
        ],
      },
    ],
    images: [
      {
        src: "/images/corporate-branding.jpg",
        alt: "Corporate branding material designed and printed by Guruji Prints",
        caption: "Corporate branding material",
      },
      {
        src: "/images/visiting-cards-deepak-mehta.jpg",
        alt: "Visiting card designed for Deepak Z Mehta by Guruji Prints",
        caption: "Visiting card design",
      },
      {
        src: "/images/books-3d/book-devotees-of-lord-krishna.webp",
        alt: "Devotees of Lord Krishna book cover designed by Guruji Prints",
        caption: "Book cover design",
        fit: "contain",
      },
    ],
    relatedSlugs: [
      "printing-services",
      "book-printing-and-production",
      "catalogue-and-magazine-printing",
    ],
  },
  {
    slug: "publishing-services",
    title: "Publishing Services",
    navTitle: "Publishing Services",
    metaTitle: "Book Publishing Services in Delhi",
    metaDescription:
      "Book publishing services in New Delhi from Guruji Prints — cover design, typesetting, editorial layout, printing and binding from manuscript to finished copies.",
    kicker: "Publishing Services",
    h1: "Book Publishing Services in Delhi",
    intro:
      "Guruji Prints supports authors, publishers, institutions and organisations through the publishing journey. From a manuscript and cover design to typesetting, printing and finished copies, we handle the steps that turn a draft into a book.",
    serviceType: "Book publishing services",
    highlights: [
      "Manuscript to finished book",
      "Cover design and typesetting",
      "Editorial layout and print-ready files",
    ],
    sections: [
      {
        heading: "End-to-end book publishing support",
        paragraphs: [
          "Our publishing service is built around the finished book. We start with your manuscript or content files, plan the page layout, design the cover, prepare the book for print, and manage the production run in hardcover, paperback or premium editions.",
          "Because design, typesetting and printing sit under one roof, there are fewer handovers and fewer chances for details to be missed. We work with authors publishing a single title as well as established publishers producing a list of books.",
        ],
        items: [
          {
            title: "Manuscript to book",
            description:
              "A guided workflow from initial content files to the finished printed book.",
          },
          {
            title: "Book cover design",
            description:
              "Front cover, back cover and spine design prepared as a complete cover spread.",
          },
          {
            title: "Typesetting and page layout",
            description:
              "Clean, consistent page composition for fiction, academic and non-fiction titles.",
          },
          {
            title: "Printing and binding",
            description:
              "Hardcover and paperback printing with perfect, case or saddle-stitch binding.",
          },
        ],
      },
      {
        heading: "Editorial design, typesetting and book layout",
        paragraphs: [
          "A book needs a rhythm that works page after page. We set headings, body text, captions, images and tables so the content is easy to read and the pages look balanced. Our editorial design work covers books, directories, prospectuses, catalogues and multi-page publications.",
          "Once the layout is approved, we prepare print-ready files, check them for common production issues, and move the title into printing. If you need help with cover concepts, image selection or page order, our team can guide you at each review stage.",
        ],
        items: [
          {
            title: "Editorial design",
            description:
              "Structured layouts for long-form content with clear sections and page flow.",
          },
          {
            title: "Layout and typography",
            description:
              "Readable type, consistent spacing and a clear hierarchy across every page.",
          },
          {
            title: "Photo editing",
            description:
              "Image cleanup, sizing and placement so photos print clearly with the text.",
          },
          {
            title: "Print-ready files",
            description:
              "Final cover and interior files checked and prepared for the printing stage.",
          },
        ],
      },
      {
        heading: "Books we have worked on",
        paragraphs: [
          "Our portfolio includes the Suprabhat series, academic titles for Amiga Press Inc., titles for D.P.B. Publishing House, the Ramayan cover, and publications for the Centre for Indian Literature. We have also designed and printed directories, a prospectus for the K.N. Rao Institute of Astrology, and book covers for other publishers and authors.",
          "You can see examples of our book covers, directories and completed titles in the portfolio. If you are planning a new title, share the manuscript details, page count, paper preference and quantity, and we will suggest a suitable publishing and printing plan.",
        ],
      },
    ],
    images: [
      {
        src: "/images/books-3d/suprabhat-title.webp",
        alt: "Suprabhat book cover published and printed by Guruji Prints",
        caption: "Suprabhat book cover",
        fit: "contain",
      },
      {
        src: "/images/books-3d/book-modern-dictionary-of-thoughts.webp",
        alt: "Modern Dictionary of Thoughts book published for D.P.B. Publishing House",
        caption: "Modern Dictionary of Thoughts",
        fit: "contain",
      },
      {
        src: "/images/books-3d/book-cover-ramayan.webp",
        alt: "Ramayan book cover designed and printed by Guruji Prints",
        caption: "Ramayan cover design",
        fit: "contain",
      },
    ],
    relatedSlugs: [
      "book-printing-and-production",
      "graphic-designing-services",
      "printing-services",
    ],
  },
  {
    slug: "book-printing-and-production",
    title: "Book Printing and Production",
    navTitle: "Book Printing & Production",
    metaTitle: "Book Printing & Production Services",
    metaDescription:
      "Book printing and production in Delhi. Guruji Prints offers hardcover and paperback printing, perfect binding, case binding, saddle stitching and typesetting.",
    kicker: "Book Printing & Production",
    h1: "Book Printing and Production Services",
    intro:
      "From a single title to a complete publishing run, Guruji Prints manages book printing and production with the right paper, binding and finish. We work with publishers, authors, schools, colleges and institutions across Delhi and India.",
    serviceType: "Book printing and production",
    highlights: [
      "Hardcover and paperback printing",
      "Perfect, case and saddle-stitch binding",
      "Quality checks before delivery",
    ],
    sections: [
      {
        heading: "Book printing for publishers, authors and institutions",
        paragraphs: [
          "We print books in hardcover and paperback, from academic titles and educational books to directories, prospectuses and premium editions. Each title is planned around its page count, paper weight, binding method and expected use.",
          "Our printing work includes titles for Amiga Press Inc., Shivank Prakashan and the Centre for Indian Literature, along with directories and publications for publishers' associations and other organisations. We can print from your print-ready files or help you prepare the book for production.",
        ],
        items: [
          {
            title: "Hardcover and paperback",
            description:
              "Durable hardcover editions and practical paperback formats for different budgets.",
          },
          {
            title: "Academic and educational books",
            description:
              "Textbooks, reference titles, workbooks and study material for institutions.",
          },
          {
            title: "Directories and prospectuses",
            description:
              "Long-life reference books, member directories and institutional prospectuses.",
          },
          {
            title: "Premium editions",
            description:
              "Better paper, finishes and binding for special editions and presentation copies.",
          },
        ],
      },
      {
        heading: "Binding and finishing options",
        paragraphs: [
          "Binding affects how a book opens, how long it lasts and how it feels in the hand. We offer perfect binding for paperbacks, case binding for hardcover books, and saddle stitching for thinner booklets and magazines. Spiral and wiro binding are also available for reports, manuals and project files.",
          "Before production, we discuss the paper stock, cover finish and binding method so the book looks right and works for its purpose. Foil stamping, spot UV and embossing can be added to covers where a more premium finish is needed.",
        ],
        items: [
          {
            title: "Perfect binding",
            description:
              "A clean, square-spine finish for paperbacks, directories and manuals.",
          },
          {
            title: "Case binding",
            description:
              "Hardcover binding for durable books and premium editions.",
          },
          {
            title: "Saddle stitching",
            description:
              "A simple folded-and-stitched binding for booklets and thinner publications.",
          },
          {
            title: "Spiral and wiro binding",
            description:
              "Practical binding for reports, theses, project files and training manuals.",
          },
        ],
      },
      {
        heading: "From print-ready files to finished books",
        paragraphs: [
          "Our production workflow starts with a check of your files, including page size, bleed, image quality and cover layout. We then move to printing, binding and finishing, with a quality check before the books are packed for delivery.",
          "Most orders are completed within 3 to 5 business days, depending on page count, binding and quantity. Rush orders can be discussed on request. Share your book details through our quote form or call us to plan the print run.",
        ],
        items: [
          {
            title: "File check and proofing",
            description:
              "We review the cover and interior files before production and flag issues early.",
          },
          {
            title: "Printing",
            description:
              "Book blocks and covers are printed with attention to colour, text sharpness and paper.",
          },
          {
            title: "Binding and finishing",
            description:
              "The printed sheets are bound, trimmed and finished according to the approved specification.",
          },
          {
            title: "Quality check and delivery",
            description:
              "Finished copies are inspected and packed carefully for delivery.",
          },
        ],
      },
    ],
    images: [
      {
        src: "/images/books-3d/book-administration-management.webp",
        alt: "Administration and Management in School Education book printed by Guruji Prints",
        caption: "Academic book printing",
        fit: "contain",
      },
      {
        src: "/images/books-3d/book-advances-biochemistry-biotechnology.webp",
        alt: "Advances in Biochemistry and Biotechnology book printed by Guruji Prints",
        caption: "Science title production",
        fit: "contain",
      },
      {
        src: "/images/books-3d/book-biomechanics-sport-exercise.webp",
        alt: "Biomechanics of Sport and Exercise book printed by Guruji Prints",
        caption: "Book cover and binding",
        fit: "contain",
      },
    ],
    relatedSlugs: [
      "publishing-services",
      "printing-services",
      "catalogue-and-magazine-printing",
    ],
  },
  {
    slug: "catalogue-and-magazine-printing",
    title: "Catalogue and Magazine Printing",
    navTitle: "Catalogue & Magazine Printing",
    metaTitle: "Catalogue & Magazine Printing Services",
    metaDescription:
      "Catalogue and magazine design, layout and printing in Laxmi Nagar, New Delhi. Guruji Prints produces product catalogues, price lists, look books and brochures.",
    kicker: "Catalogue & Magazine Printing",
    h1: "Catalogue and Magazine Printing Services",
    intro:
      "Guruji Prints designs, lays out and prints catalogues, price lists, look books, brochures and magazines for publishers, retailers and institutions. We handle the pages, the cover and the final print production as one project.",
    serviceType: "Catalogue and magazine design and printing",
    highlights: [
      "Catalogue design and layout",
      "Magazine editorial design",
      "Print production and finishing",
    ],
    sections: [
      {
        heading: "Catalogue design and printing",
        paragraphs: [
          "A catalogue has to present many products clearly and make browsing easy. We organise your content into a logical page sequence, set consistent headings and product details, and design the front and back covers as one complete piece.",
          "Our catalogue work includes the Random Publishing UK Ltd catalogue 2024-25 and Amiga Press Inc. catalogues for 2023-24 and 2022-23. From a short price list to a full product catalogue, we can handle the design, layout and printing under one roof.",
        ],
        items: [
          {
            title: "Product catalogues",
            description:
              "Structured pages for product photos, descriptions, specifications and prices.",
          },
          {
            title: "Service catalogues",
            description:
              "Clear presentation of services, packages and company information.",
          },
          {
            title: "Look books",
            description:
              "Image-led layouts for collections, launches and brand presentations.",
          },
          {
            title: "Price lists",
            description:
              "Simple, readable formats for trade and retail price updates.",
          },
          {
            title: "Front and back cover design",
            description:
              "A cover system that works across the front, spine and back of the catalogue.",
          },
          {
            title: "Print production",
            description:
              "Printing, binding and finishing matched to the catalogue's page count and use.",
          },
        ],
      },
      {
        heading: "Magazine layout and editorial design",
        paragraphs: [
          "Magazines need a layout that keeps long-form content interesting. We create editorial grids, set headings and body text, place images and captions, and keep the visual rhythm consistent from the first page to the last.",
          "Our editorial design service covers layout and typography, photo editing and print-ready files. Whether it is a house magazine, a news bulletin or a special publication, we prepare the pages for print and check the final files before production.",
        ],
        items: [
          {
            title: "Editorial design",
            description:
              "Page layouts for features, columns, interviews, photo essays and regular sections.",
          },
          {
            title: "Layout and typography",
            description:
              "Readable type and a consistent hierarchy across every page and spread.",
          },
          {
            title: "Photo editing",
            description:
              "Image selection, cropping and preparation so photos print cleanly.",
          },
          {
            title: "Print-ready files",
            description:
              "Final pages checked for resolution, spacing and print production requirements.",
          },
        ],
      },
      {
        heading: "Brochures, catalogues and finishing",
        paragraphs: [
          "We also design and print brochures, pamphlets and other marketing material that supports your catalogue or magazine. Brochures are available as bi-fold or tri-fold pieces, with options such as premium paper stocks, foil stamping and die-cut shapes.",
          "Tell us the page count, finished size, paper preference and quantity. We will suggest a practical specification and a timeline that fits your publication schedule.",
        ],
        items: [
          {
            title: "Bi-fold and tri-fold brochures",
            description:
              "Compact marketing pieces for services, products and events.",
          },
          {
            title: "Die-cut options",
            description:
              "Custom shapes and cut-outs that give a brochure or catalogue a distinct finish.",
          },
          {
            title: "Premium paper stocks",
            description:
              "Paper choices that improve the look, feel and durability of the publication.",
          },
          {
            title: "Foil stamping",
            description:
              "A metallic accent for covers, titles and key brand elements.",
          },
        ],
      },
    ],
    images: [
      {
        src: "/images/random-catalogue.jpg",
        alt: "Random Publishing UK Ltd catalogue 2024-25 designed and printed by Guruji Prints",
        caption: "Random Publishing UK Ltd catalogue 2024-25",
        fit: "contain",
      },
      {
        src: "/images/catalogue-amiga-front.jpg",
        alt: "Amiga Press Inc. catalogue front cover designed by Guruji Prints",
        caption: "Amiga Press Inc. catalogue",
        fit: "contain",
      },
      {
        src: "/images/brochure.jpg",
        alt: "Tri-fold brochure designed and printed by Guruji Prints",
        caption: "Tri-fold brochure design and print",
      },
    ],
    relatedSlugs: [
      "graphic-designing-services",
      "printing-services",
      "publishing-services",
    ],
  },
];

const serviceSlugById: Record<string, string> = {
  "book-publishing": "publishing-services",
  "brochure-design": "catalogue-and-magazine-printing",
  "catalogue-design": "catalogue-and-magazine-printing",
  "flyers-pamphlets": "printing-services",
  "business-cards": "printing-services",
  "corporate-branding": "graphic-designing-services",
  "packaging-design": "graphic-designing-services",
  "magazine-layout": "catalogue-and-magazine-printing",
  "educational-material": "printing-services",
  "question-papers": "printing-services",
  "marriage-invitation-cards": "printing-services",
  "spiral-wiro-binding": "printing-services",
  "custom-print": "printing-services",
  "graphic-design": "graphic-designing-services",
};

export function getServicePage(slug: string): ServicePage | undefined {
  return servicePages.find((page) => page.slug === slug);
}

export function getServicePageHref(serviceId: string): string | null {
  const slug = serviceSlugById[serviceId];
  return slug ? `/services/${slug}` : null;
}

export function getRelatedPages(page: ServicePage): ServicePage[] {
  return page.relatedSlugs
    .map((slug) => getServicePage(slug))
    .filter((item): item is ServicePage => Boolean(item));
}
