/**
 * Editable data store for the "Build With Us", "Our Work", and "What’s Next" pages.
 *
 * Update copy, image paths (`image.src`), alt text (`image.alt`), optional initiative
 * statuses (`"Planned" | "In Development" | "Pilot" | "Launched"`), or detail URLs here.
 */
window.NEUROLINX_SECTIONS_DATA = {
  buildWithUs: {
    id: 'build-with-us',
    headingPrefix: 'Your Challenge. ',
    headingHighlight: 'Our Engineering.',
    paragraphs: [
      'Some requirements do not fit an existing product.',
      'You may need to connect an older machine, develop a custom controller, build a monitoring platform, or bring a new electronics concept to life.',
      'Bring us the requirement. We will work with you to define the hardware, connectivity, and software it needs.',
    ],
    cta: {
      label: 'Discuss Your Project',
      href: '?topic=Build%20With%20Us%20%E2%80%94%20Custom%20Engineering%20Project#enquiry',
    },
    services: [
      {
        id: 'electronics-embedded',
        title: 'Electronics & Embedded Development',
        description: 'Custom electronics, controllers, and firmware for your application.',
        icon: 'embedded',
        href: '',
      },
      {
        id: 'connectivity-integration',
        title: 'Connectivity & System Integration',
        description: 'Communication interfaces and IoT integration across devices and systems.',
        icon: 'connectivity',
        href: '',
      },
      {
        id: 'dashboards-software',
        title: 'Dashboards & Business Software',
        description: 'Monitoring platforms, operational dashboards, POS, ERP, and custom applications.',
        icon: 'dashboards',
        href: '',
      },
      {
        id: 'web-mobile-apps',
        title: 'Web & Mobile Applications',
        description: 'Digital interfaces that help users interact with your products and services.',
        icon: 'apps',
        href: '',
      },
    ],
  },

  ourWork: {
    id: 'our-work',
    headingPrefix: 'From Engineering Ideas to ',
    headingHighlight: 'Completed Work.',
    description:
      'Explore selected projects across railway electronics, automation, connected systems, and software.',
    cta: {
      label: 'View Our Work',
      href: 'build-with-us.html?topic=Our%20Work%20%E2%80%94%20Completed%20Projects%20Enquiry#enquiry',
    },
    projects: [
      {
        id: 'fogpass-v2-v3',
        title: 'FogPass V2 & V3',
        description: 'A closer look at our engineering contribution to two versions of the FogPass project.',
        placeholderKind: 'project',
        image: {
          src: '',
          alt: 'FogPass V2 and V3 railway electronics project preview',
          placeholderLabel: 'Project image to be added',
        },
        detailHref: '',
        detailLabel: 'View Project',
      },
      {
        id: 'railway-electronics-work',
        title: 'Railway Electronics',
        description: 'Our work on signal exchangers and foot lamps for railway applications.',
        placeholderKind: 'project',
        image: {
          src: '',
          alt: 'Signal exchangers and foot lamps railway electronics project preview',
          placeholderLabel: 'Project image to be added',
        },
        detailHref: '',
        detailLabel: 'View Project',
      },
      {
        id: 'smart-automation-work',
        title: 'Smart Automation',
        description: 'Bringing control devices, connectivity, and user interfaces together.',
        placeholderKind: 'project',
        image: {
          src: '',
          alt: 'Smart automation control devices and connected interfaces preview',
          placeholderLabel: 'Project image to be added',
        },
        detailHref: '',
        detailLabel: 'View Project',
      },
      {
        id: 'software-monitoring-work',
        title: 'Software & Monitoring',
        description: 'POS, ERP, smart-metering dashboards, and custom application development.',
        placeholderKind: 'application',
        image: {
          src: '',
          alt: 'Software and monitoring dashboard application preview',
          placeholderLabel: 'Application screenshot to be added',
        },
        detailHref: '',
        detailLabel: 'View Project',
      },
    ],
  },

  whatsNext: {
    id: 'whats-next',
    headingPrefix: 'The Next Chapter of ',
    headingHighlight: 'Our Engineering Story.',
    paragraphs: [
      'Our next direction builds on the work already underway across electronics, connectivity, and software.',
      'We are preparing to extend that foundation into AI, robotics, and semiconductor design.',
    ],
    cta: {
      label: 'Explore What’s Next',
      href: 'build-with-us.html?topic=What%E2%80%99s%20Next%20%E2%80%94%20Future%20Engineering%20Initiatives#enquiry',
    },
    allowedStatuses: ['Planned', 'In Development', 'Pilot', 'Launched'],
    initiatives: [
      {
        id: 'ai-intelligent-apps',
        title: 'AI & Intelligent Applications',
        description: 'Exploring how intelligence can become part of connected products and software.',
        illustration: 'ai',
        // Set to "Planned", "In Development", "Pilot", or "Launched" once confirmed.
        status: '',
      },
      {
        id: 'robotics-automation',
        title: 'Robotics & Automation',
        description:
          'Bringing together electronics, embedded control, communication, and applications for future robotic systems.',
        illustration: 'robotics',
        status: '',
      },
      {
        id: 'semiconductor-chip-design',
        title: 'Semiconductor & Chip Design',
        description: 'Preparing for deeper work at the chip-design level.',
        illustration: 'semiconductor',
        status: '',
      },
    ],
  },
};
