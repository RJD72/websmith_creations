import {
  getPublishedProjects,
  getCaseStudyPath,
} from "../../src/data/portfolio/projectSelectors.js";

export const testimonials = [
  {
    projectId: "huron-bjj",
    quote:
      "WebSmith Creations is top of the line! Rob created our website and we couldn't be happier!",
    name: "Sarah Garrity",
    title: "Co-owner of Huron BJJ",
  },
  {
    projectId: "huron-bjj",
    quote:
      "Big shoutout to @rob.deer, our blue belt and the mastermind behind the design. As a Jiu-Jitsu practitioner himself, Rob understands the energy, culture, and community of our gym, allowing him to perfectly capture our vibe on the site. If you need a professional website that truly reflects your brand, reach out to him on Facebook at WebSmith Creations!",
    name: "Shaun Garrity",
    title: "Co-owner of Huron BJJ",
  },
  {
    projectId: "timeless-rustic-acres",
    quote:
      "Rob from Websmith Creations completely exceeded our expectations with our new website! We wanted a site that captured the charm and warmth of our King Charles Cavalier puppies, and Rob delivered exactly that. The design is beautiful, easy to navigate, and truly reflects the heart of our breeding program. What really stood out was Rob’s patience—he took the time to walk us through every step, even though we’re not tech-savvy. If you need a website that works as hard as you do, Rob is the best in the business!",
    name: "Mike & Angie",
    title: "Owners of Timeless Rustic Acres",
  },
  {
    projectId: "dp-music-therapy",
    quote:
      "Rob was easy to work with and designed a beautiful website for my business! He made changes quickly when asked and made the process so easy",
    name: "Dana Prouse",
    title: "Owner of DP Music Therapy",
  },
  {
    projectId: "neutel-precision-fab",
    quote:
      "Absolutely fantastic experience with Websmith Creations! They did an amazing job bringing my vision to life. Great communication, professional service, and excellent attention to detail from start to finish. Couldn’t be happier with the results and the quality of work. Highly recommend them to anyone looking for a website! and top-notch service!\n\nWould definitely work with them again!",
    name: "John Neutel",
    title: "Owner of Neutel Precision Fab",
  },
];

const projectRecords = [
  {
    id: "huron-bjj",
    name: "Huron BJJ",
    slug: "huron-bjj",
    order: 10,
    publicationStatus: "published",
    availabilityStatus: "live",
    category: "business-website",
    type: "Martial arts academy",
    links: {
      live: {
        url: "https://huronbjj.com/",
      },
      demo: null,
    },
    media: {
      card: {
        src: "/images/projects/huron-bjj/card.webp",
        alt: "Huron BJJ website displayed on a desktop screen",
        width: 960,
        height: 600,
      },
      desktop: {
        src: "/images/projects/huron-bjj/desktop.webp",
        alt: "Desktop view of the Huron BJJ homepage",
        width: 2880,
        height: 1800,
        variants: [
          {
            src: "/images/projects/huron-bjj/card.webp",
            width: 960,
          },
        ],
      },

      mobile: {
        src: "/images/projects/huron-bjj/mobile.webp",
        alt: "Mobile view of the Huron BJJ homepage",
        width: 780,
        height: 1688,
      },

      gallery: [
        {
          src: "/images/projects/huron-bjj/adult_program.webp",
          alt: "Huron BJJ adult martial arts program page",
          width: 2880,
          height: 1800,
          caption:
            "Dedicated program information helps prospective members explore their training options.",
          thumbnail: {
            src: "/images/projects/huron-bjj/adult_program-thumb.webp",
            width: 960,
            height: 600,
          },
        },
        {
          src: "/images/projects/huron-bjj/schedule.webp",
          alt: "Huron BJJ class schedule",
          width: 1440,
          height: 900,
          caption: "Clear class scheduling information for academy members.",
          thumbnail: {
            src: "/images/projects/huron-bjj/schedule-thumb.webp",
            width: 960,
            height: 600,
          },
        },
        {
          src: "/images/projects/huron-bjj/signup.webp",
          alt: "Huron BJJ membership sign-up experience",
          width: 2880,
          height: 1800,
          caption: "A clear pathway for prospective members to register.",
        },
      ],

      social: {
        src: "/images/projects/huron-bjj/social.jpg",
        alt: "WebSmith Creations case study featuring the Huron BJJ website",
        width: 1200,
        height: 630,
      },
    },
    description:
      "A responsive local-business website that helps prospective members understand the academy, explore its programs and find the right next step.",
    features: [
      "Clear program and schedule information",
      "Prominent free-class and sign-up actions",
      "Gymdesk sign-up integration",
    ],
    technologies: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript"],
    seo: {
      title: "Huron BJJ Website Case Study",
      description:
        "See how WebSmith Creations organized programs, schedules, free-class actions and Gymdesk sign-up pathways for Huron BJJ in Goderich, Ontario.",
      socialDescription:
        "A responsive martial arts academy website with clear programs, schedules and sign-up actions",
      structuredDataDescription:
        "A case study about the responsive website WebSmith Creations built for Huron BJJ.",
    },
    caseStudy: {
      ctaHeadline:
        "Need a better way to turn interested visitors into customers?",
      headline: "A clear, action-focused website for Huron BJJ.",
      overview:
        "Huron BJJ is a martial arts academy in Goderich, Ontario, offering programs for children, teens and adults. Its responsive website gives prospective members a straightforward way to learn about the academy and choose a next step.",
      needsIntro:
        "The website needed to organize a growing range of information without making first-time visitors work to find the essentials.",
      needs: [
        "Explain the academy’s programs for different ages and interests",
        "Make schedules and practical class information easy to find",
        "Keep free-class and membership actions visible throughout the journey",
        "Connect sign-up activity with the academy’s Gymdesk system",
      ],
      approach: [
        "The content was organized around the questions a prospective member is most likely to ask: which program fits, when classes run and how to get started.",
        "Responsive layouts, clear calls to action and focused program pages keep those answers usable from a phone or a larger screen. Gymdesk links connect interested visitors directly with the academy’s existing sign-up workflow.",
      ],
      result:
        "The delivered site brings programs, schedules, free-class information and membership actions into one consistent experience that reflects the academy’s community.",
      benefits: [
        "Helps prospective members identify suitable programs and find class schedules.",
        "Provides a direct pathway to free classes and membership registration.",
        "Creates a consistent online experience across desktop and mobile devices.",
      ],
    },
  },
  {
    id: "timeless-rustic-acres",
    name: "Timeless Rustic Acres",
    slug: "timeless-rustic-acres",
    order: 20,
    publicationStatus: "published",
    availabilityStatus: "live",
    category: "business-website",
    type: "Cavalier King Charles Spaniel breeder",
    links: {
      live: {
        url: "https://timelessrusticacres.com/",
      },
      demo: null,
    },
    media: {
      card: {
        src: "/images/projects/timeless-rustic-acres/card.webp",
        alt: "Timeless Rustic Acres website displayed on a desktop screen",
        width: 960,
        height: 600,
      },
      desktop: {
        src: "/images/projects/timeless-rustic-acres/desktop.webp",
        alt: "Desktop view of the Timeless Rustic Acres homepage",
        width: 2880,
        height: 1800,
        variants: [
          {
            src: "/images/projects/timeless-rustic-acres/card.webp",
            width: 960,
          },
        ],
      },

      mobile: {
        src: "/images/projects/timeless-rustic-acres/mobile.webp",
        alt: "Mobile view of the Timeless Rustic Acres homepage",
        width: 780,
        height: 1688,
      },

      gallery: [
        {
          src: "/images/projects/timeless-rustic-acres/parents.webp",
          alt: "Timeless Rustic Acres breeding dogs page",
          width: 2880,
          height: 1800,
          caption:
            "Introduces prospective families to the parent dogs and breeding program.",
          thumbnail: {
            src: "/images/projects/timeless-rustic-acres/parents-thumb.webp",
            width: 960,
            height: 600,
          },
        },
        {
          src: "/images/projects/timeless-rustic-acres/puppies.webp",
          alt: "Timeless Rustic Acres puppy information page",
          width: 1920,
          height: 1200,
          caption:
            "Puppy information and photography help prospective families explore the breeding program.",
          thumbnail: {
            src: "/images/projects/timeless-rustic-acres/puppies-thumb.webp",
            width: 960,
            height: 600,
          },
        },
        {
          src: "/images/projects/timeless-rustic-acres/contact.webp",
          alt: "Timeless Rustic Acres contact page",
          width: 2880,
          height: 1800,
          caption:
            "A straightforward way for interested families to contact the breeders.",
        },
      ],

      social: {
        src: "/images/projects/timeless-rustic-acres/social.jpg",
        alt: "WebSmith Creations case study featuring the Timeless Rustic Acres website",
        width: 1200,
        height: 630,
      },
    },
    description:
      "A warm, easy-to-navigate website that introduces the breeding program and gives prospective families a clear way to view puppies and get in touch.",
    features: [
      "Puppy profiles and image gallery",
      "Simple, responsive navigation",
      "Straightforward contact experience",
    ],
    technologies: ["React", "Vite", "React Router", "Tailwind CSS"],
    seo: {
      title: "Timeless Rustic Acres Website Case Study",
      description:
        "Explore the responsive Timeless Rustic Acres website, with welcoming puppy information, galleries, simple navigation and a clear contact experience.",
      socialDescription:
        "A warm, responsive breeder website with puppy profiles, galleries and straightforward contact.",
      structuredDataDescription:
        "A case study about the responsive website WebSmith Creations built for Timeless Rustic Acres.",
    },
    caseStudy: {
      ctaHeadline: "Want a website that reflects the quality of your business?",
      headline: "A warm, easy-to-explore website for Timeless Rustic Acres.",
      overview:
        "Timeless Rustic Acres raises Cavalier King Charles Spaniels. Its website gives prospective families a welcoming place to learn about the breeding program, view puppies and make contact.",
      needsIntro:
        "The website needed to balance visual warmth with simple navigation and practical information for prospective puppy owners.",
      needs: [
        "Introduce the breeding program clearly and personally",
        "Present puppy information and photography in an inviting gallery",
        "Keep navigation comfortable across mobile and desktop screens",
        "Provide a direct, uncomplicated way to ask questions",
      ],
      approach: [
        "The design uses the client’s imagery and a warm visual tone to keep the puppies and breeding program at the centre of the experience.",
        "Reusable React pages and responsive navigation organize profiles, galleries and contact information without overcomplicating the path through the site.",
      ],
      result:
        "The delivered site gives the breeding program a professional online home with clear puppy information, accessible navigation and a simple contact experience.",
      benefits: [
        "Gives prospective families a professional introduction to the breeding program.",
        "Makes puppy information and photography easy to explore in one place.",
        "Provides a straightforward way for interested families to contact the breeders.",
      ],
    },
  },
  {
    id: "dp-music-therapy",
    name: "DP Music Therapy",
    slug: "dp-music-therapy",
    order: 30,
    publicationStatus: "published",
    availabilityStatus: "live",
    category: "business-website",
    type: "Music therapy practice",
    links: {
      live: {
        url: "https://dpmusictherapy.com/",
      },
      demo: null,
    },
    media: {
      card: {
        src: "/images/projects/dp-music-therapy/card.webp",
        alt: "DP Music Therapy website displayed on a desktop screen",
        width: 960,
        height: 600,
      },

      desktop: {
        src: "/images/projects/dp-music-therapy/desktop.webp",
        alt: "Desktop view of the DP Music Therapy homepage",
        width: 2880,
        height: 1800,
        variants: [
          {
            src: "/images/projects/dp-music-therapy/card.webp",
            width: 960,
          },
        ],
      },

      mobile: {
        src: "/images/projects/dp-music-therapy/mobile.webp",
        alt: "Mobile view of the DP Music Therapy homepage",
        width: 780,
        height: 1688,
      },

      gallery: [
        {
          src: "/images/projects/dp-music-therapy/about-me.webp",
          alt: "DP Music Therapy about page introducing Dana Prouse",
          width: 2880,
          height: 1800,
          caption:
            "Introduces prospective clients to the person behind the practice.",
          thumbnail: {
            src: "/images/projects/dp-music-therapy/about-me-thumb.webp",
            width: 960,
            height: 600,
          },
        },
        {
          src: "/images/projects/dp-music-therapy/programs-services.webp",
          alt: "DP Music Therapy programs and services page",
          width: 2880,
          height: 1800,
          caption:
            "Clearly organized programs and service information help visitors understand their options.",
          thumbnail: {
            src: "/images/projects/dp-music-therapy/programs-services-thumb.webp",
            width: 960,
            height: 600,
          },
        },
        {
          src: "/images/projects/dp-music-therapy/contact.webp",
          alt: "DP Music Therapy contact page",
          width: 2880,
          height: 1800,
          caption:
            "Provides a straightforward contact pathway for prospective clients.",
          thumbnail: {
            src: "/images/projects/dp-music-therapy/contact-thumb.webp",
            width: 960,
            height: 600,
          },
        },
      ],

      social: {
        src: "/images/projects/dp-music-therapy/social.jpg",
        alt: "WebSmith Creations case study featuring the DP Music Therapy website",
        width: 1200,
        height: 630,
      },
    },
    description:
      "A calm, reassuring website that makes therapy services easier to understand and gives families, individuals and facilities a clear route to connect.",
    features: [
      "Clearly organized service information",
      "Responsive, accessible page structure",
      "Direct contact pathways",
    ],
    technologies: ["Responsive design", "HTML5", "Tailwind CSS", "JavaScript"],
    seo: {
      title: "DP Music Therapy Website Case Study",
      description:
        "See the accessible, responsive DP Music Therapy website, designed to organize service information and create clear pathways to contact.",
      socialDescription:
        "A calm, responsive music therapy website with understandable services and clear contact pathways.",
      structuredDataDescription:
        "A case study about the responsive website WebSmith Creations built for DP Music Therapy.",
    },
    caseStudy: {
      ctaHeadline:
        "Need to make your services easier for customers to discover?",
      headline: "A calm, accessible website for DP Music Therapy.",
      overview:
        "DP Music Therapy provides music therapy, adapted lessons, recreation classes and related services. The website presents those options in a reassuring, understandable structure.",
      needsIntro:
        "The website needed to help individuals, families and facilities understand a varied service offering and find the right contact pathway.",
      needs: [
        "Explain music therapy and related programs in plain language",
        "Organize service information for different visitors and settings",
        "Support comfortable reading and navigation on mobile devices",
        "Make availability and contact pathways easy to locate",
      ],
      approach: [
        "The page structure separates programs and supporting information into clear, descriptive sections so visitors can scan before reading in depth.",
        "Responsive layouts, semantic headings and visible contact actions support a calmer experience across screen sizes and input methods.",
      ],
      result:
        "The delivered site gives DP Music Therapy a responsive, reassuring place to explain its services and guide visitors toward contact.",
      benefits: [
        "Makes therapy services easier to understand for individuals, families and facilities.",
        "Helps prospective clients identify relevant programs and services.",
        "Provides clear contact pathways across desktop and mobile devices.",
      ],
    },
  },
  {
    id: "neutel-precision-fab",
    name: "Neutel Precision Fab",
    slug: "neutel-precision-fab",
    order: 40,
    publicationStatus: "published",
    availabilityStatus: "live",
    category: "e-commerce",
    type: "Custom metal fabrication and Shopify e-commerce",

    links: {
      live: {
        url: "https://npfab.ca/",
      },
      demo: null,
    },

    media: {
      card: {
        src: "/images/projects/neutel-precision-fab/card.webp",
        alt: "Neutel Precision Fab Shopify website displayed on a desktop screen",
        width: 960,
        height: 600,
      },
      desktop: {
        src: "/images/projects/neutel-precision-fab/desktop.webp",
        alt: "Desktop view of the Neutel Precision Fab website",
        width: 2880,
        height: 1800,
        variants: [
          {
            src: "/images/projects/neutel-precision-fab/card.webp",
            width: 960,
          },
        ],
      },

      mobile: {
        src: "/images/projects/neutel-precision-fab/mobile.webp",
        alt: "Mobile view of the Neutel Precision Fab website",
        width: 780,
        height: 1688,
      },

      gallery: [
        {
          src: "/images/projects/neutel-precision-fab/products.webp",
          alt: "Neutel Precision Fab online product catalogue",
          width: 2880,
          height: 1800,
          caption:
            "A centralized online catalogue for fabrication products and accessories.",
          thumbnail: {
            src: "/images/projects/neutel-precision-fab/products-thumb.webp",
            width: 960,
            height: 600,
          },
        },
        {
          src: "/images/projects/neutel-precision-fab/product-detail.webp",
          alt: "Neutel Precision Fab Shopify product detail page",
          width: 2880,
          height: 1800,
          caption: "Product information and configurable product options.",
          thumbnail: {
            src: "/images/projects/neutel-precision-fab/product-detail-thumb.webp",
            width: 960,
            height: 600,
          },
        },
        {
          src: "/images/projects/neutel-precision-fab/fabrication-gallery.webp",
          alt: "Gallery showcasing completed metal fabrication projects",
          width: 2880,
          height: 1800,
          caption:
            "A dedicated gallery showcasing the client's fabrication capabilities.",
          thumbnail: {
            src: "/images/projects/neutel-precision-fab/fabrication-gallery-thumb.webp",
            width: 960,
            height: 600,
          },
        },
      ],

      social: {
        src: "/images/projects/neutel-precision-fab/social.jpg",
        alt: "WebSmith Creations case study featuring the Neutel Precision Fab Shopify store",
        width: 1200,
        height: 630,
      },
    },

    description:
      "A customized Shopify e-commerce website that transforms a social media-based business presence into a professional online storefront for metal fabrication products and custom work.",

    features: [
      "Customized Shopify theme and Liquid development",
      "Product catalogue and configurable product variants",
      "Online payment and shipping configuration",
      "Custom fabrication quote pathways",
      "Responsive storefront and project gallery",
    ],

    technologies: ["Shopify", "Liquid", "HTML5", "CSS3", "JavaScript"],

    seo: {
      title: "Neutel Precision Fab Shopify Case Study",

      description:
        "See how WebSmith Creations helped Neutel Precision Fab launch a customized Shopify store with product variants, online payments and quote requests.",

      socialDescription:
        "From social media to a professional online storefront. Explore the customized Shopify e-commerce solution developed for Neutel Precision Fab.",

      structuredDataDescription:
        "A case study about the customized Shopify e-commerce and fabrication website developed by WebSmith Creations for Neutel Precision Fab.",
    },

    caseStudy: {
      headline:
        "Transforming a social media-based business presence into a professional e-commerce and custom fabrication platform.",

      overview:
        "Neutel Precision Fab is an Ontario-based metal fabrication business specializing in plasma cutting, custom metalwork and shop-built products. Previously relying on social media for its online presence, the business needed a professional website that could showcase its fabrication capabilities, sell products online and provide customers with a direct way to request custom work.",

      needsIntro:
        "The business needed an independent online presence that could support both traditional e-commerce and custom fabrication inquiries.",

      needs: [
        "Establish a professional online presence independent of social media",
        "Create a centralized catalogue for available products",
        "Support product variants and customer selections",
        "Configure online payments and shipping",
        "Showcase completed fabrication projects",
        "Provide clear pathways for custom fabrication inquiries",
      ],

      approach: [
        "WebSmith Creations developed a Shopify e-commerce website using an existing theme customized to reflect the client's industrial brand and business requirements.",

        "Custom Liquid development and JavaScript extended the storefront's presentation and functionality, while product variants, payment processing and shipping settings were configured to support online purchasing.",

        "The website combines e-commerce functionality with service-based content, allowing customers to purchase available products or request a quote for custom fabrication work.",
      ],

      benefits: [
        "Provides the business with an independent and professional online presence",
        "Allows customers to browse products and select available options",
        "Supports online purchasing and order fulfillment",
        "Demonstrates fabrication capabilities through completed project imagery",
        "Accommodates custom work alongside standard product sales",
        "Provides a consistent experience across desktop and mobile devices",
      ],

      result:
        "The completed website provides Neutel Precision Fab with an independent online storefront that combines product sales, custom fabrication inquiries and business promotion in one centralized platform.",

      ctaHeadline: "Ready to turn your business into an online storefront?",
    },
  },
];

export const projects = getPublishedProjects(projectRecords).map((project) => ({
  ...project,
  internalUrl: getCaseStudyPath(project),
  image: project.media.card.src,
  imageAlt: project.media.card.alt,
  imageWidth: project.media.card.width,
  imageHeight: project.media.card.height,
}));
