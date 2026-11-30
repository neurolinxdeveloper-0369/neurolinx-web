/**
 * Editable catalog data for What We Build (what-we-build.html).
 *
 * How to customize:
 * 1. Add real photos by setting `image.src` (e.g. 'assets/products/touch-panel.jpg')
 *    and updating `image.alt`. The placeholder label is removed automatically.
 * 2. Set `status` to one of:
 *      - 'Available Product'        (only once commercial availability is confirmed)
 *      - 'Completed Custom Project' (for completed project work)
 *      - 'Engineering Capability'   (for custom engineering & integration services)
 *      - null                       (omits the badge when status is unconfirmed)
 * 3. Add a real detail page URL in `actionHref` alongside `actionLabel: 'View Details'`
 *    when available. Leave empty to route to the enquiry section (`Discuss Your Requirement`).
 */
window.WHAT_WE_BUILD_DATA = {
  intro: {
    headingPrefix: 'Explore ',
    headingHighlight: 'What We Build.',
    description:
      'Discover our work across smart automation, energy systems, railway electronics, and industrial connectivity.',
  },

  enquiry: {
    targetEmail: 'support@neurolinx.in',
    phonePrimary: '+91 7013486961',
    phoneSecondary: '+91 8074067851',
    address: 'C12/A, Industrial Area, Kushaiguda, Hyderabad, Secunderabad, Telangana 500062',
  },

  categories: [
    {
      id: 'smart-home-automation',
      number: '01',
      title: 'Smart Home & Building Automation',
      description: 'Explore devices for connected control across homes and buildings.',
      placeholderKind: 'product',
      items: [
        {
          id: 'touch-panels',
          name: 'Touch Panels',
          description: 'Interfaces for controlling connected devices.',
          status: null, // Set to 'Available Product' once availability is confirmed
          image: {
            src: '',
            alt: 'Touch Panels for smart home and building automation',
            placeholderLabel: 'Product image to be added',
          },
          actionLabel: 'Discuss Your Requirement',
          actionHref: '',
        },
        {
          id: 'smart-switches',
          name: 'Smart Switches',
          description: 'Switching devices for automation applications.',
          status: null,
          image: {
            src: '',
            alt: 'Smart Switches for building and home automation',
            placeholderLabel: 'Product image to be added',
          },
          actionLabel: 'Discuss Your Requirement',
          actionHref: '',
        },
        {
          id: 'ir-blasters',
          name: 'IR Blasters',
          description: 'Infrared control for compatible appliances.',
          status: null,
          image: {
            src: '',
            alt: 'IR Blasters for infrared appliance control',
            placeholderLabel: 'Product image to be added',
          },
          actionLabel: 'Discuss Your Requirement',
          actionHref: '',
        },
        {
          id: 'curtain-controllers',
          name: 'Curtain Controllers',
          description: 'Controllers for curtain automation.',
          status: null,
          image: {
            src: '',
            alt: 'Curtain Controllers for automated window treatments',
            placeholderLabel: 'Product image to be added',
          },
          actionLabel: 'Discuss Your Requirement',
          actionHref: '',
        },
        {
          id: 'water-level-controllers',
          name: 'Water-Level Controllers',
          description: 'Controllers for water-level management.',
          status: null,
          image: {
            src: '',
            alt: 'Water-Level Controllers for building water management',
            placeholderLabel: 'Product image to be added',
          },
          actionLabel: 'Discuss Your Requirement',
          actionHref: '',
        },
        {
          id: 'iot-hubs',
          name: 'IoT Hubs',
          description: 'Connectivity hubs for supported devices and systems.',
          status: null,
          image: {
            src: '',
            alt: 'IoT Hubs for smart home and building device connectivity',
            placeholderLabel: 'Product image to be added',
          },
          actionLabel: 'Discuss Your Requirement',
          actionHref: '',
        },
      ],
    },

    {
      id: 'energy-power-electronics',
      number: '02',
      title: 'Energy & Power Electronics',
      description: 'Explore our work across power supply, conversion, protection, and metering.',
      placeholderKind: 'product',
      items: [
        {
          id: 'power-supplies',
          name: 'Power Supplies',
          description: 'Power-supply solutions for application requirements.',
          status: null,
          image: {
            src: '',
            alt: 'Power Supplies for application requirements',
            placeholderLabel: 'Product image to be added',
          },
          actionLabel: 'Discuss Your Requirement',
          actionHref: '',
        },
        {
          id: 'surge-protection',
          name: 'Surge Protection',
          description: 'Surge-protection solutions.',
          status: null,
          image: {
            src: '',
            alt: 'Surge Protection electronics',
            placeholderLabel: 'Product image to be added',
          },
          actionLabel: 'Discuss Your Requirement',
          actionHref: '',
        },
        {
          id: 'buck-converters',
          name: 'Buck Converters',
          description: 'DC voltage step-down converters.',
          status: null,
          image: {
            src: '',
            alt: 'Buck Converters DC voltage step-down modules',
            placeholderLabel: 'Product image to be added',
          },
          actionLabel: 'Discuss Your Requirement',
          actionHref: '',
        },
        {
          id: 'boost-converters',
          name: 'Boost Converters',
          description: 'DC voltage step-up converters.',
          status: null,
          image: {
            src: '',
            alt: 'Boost Converters DC voltage step-up modules',
            placeholderLabel: 'Product image to be added',
          },
          actionLabel: 'Discuss Your Requirement',
          actionHref: '',
        },
        {
          id: 'energy-meters',
          name: 'Energy Meters',
          description: 'Electrical measurement and metering devices.',
          status: null,
          image: {
            src: '',
            alt: 'Energy Meters for electrical measurement and metering',
            placeholderLabel: 'Product image to be added',
          },
          actionLabel: 'Discuss Your Requirement',
          actionHref: '',
        },
      ],
    },

    {
      id: 'railway-electronics',
      number: '03',
      title: 'Railway Electronics',
      description: 'Explore our completed engineering work for railway applications.',
      placeholderKind: 'project',
      items: [
        {
          id: 'fogpass-v2',
          name: 'FogPass V2',
          description: 'Completed engineering work on FogPass version 2.',
          status: 'Completed Custom Project',
          image: {
            src: '',
            alt: 'FogPass V2 railway electronics project',
            placeholderLabel: 'Project image to be added',
          },
          actionLabel: 'Discuss Your Requirement',
          actionHref: '',
        },
        {
          id: 'fogpass-v3',
          name: 'FogPass V3',
          description: 'Completed engineering work on FogPass version 3.',
          status: 'Completed Custom Project',
          image: {
            src: '',
            alt: 'FogPass V3 railway electronics project',
            placeholderLabel: 'Project image to be added',
          },
          actionLabel: 'Discuss Your Requirement',
          actionHref: '',
        },
        {
          id: 'signal-exchangers',
          name: 'Signal Exchangers',
          description: 'Completed railway electronics work.',
          status: 'Completed Custom Project',
          image: {
            src: '',
            alt: 'Signal Exchangers railway electronics project',
            placeholderLabel: 'Project image to be added',
          },
          actionLabel: 'Discuss Your Requirement',
          actionHref: '',
        },
        {
          id: 'foot-lamps',
          name: 'Foot Lamps',
          description: 'Completed railway electronics work.',
          status: 'Completed Custom Project',
          image: {
            src: '',
            alt: 'Foot Lamps railway electronics project',
            placeholderLabel: 'Project image to be added',
          },
          actionLabel: 'Discuss Your Requirement',
          actionHref: '',
        },
      ],
    },

    {
      id: 'industrial-iot-connectivity',
      number: '04',
      title: 'Industrial IoT & Connectivity',
      description:
        'Connect equipment and applications through custom IoT development and communication integration.',
      placeholderKind: 'project',
      items: [
        {
          id: 'rs232-rs485-interfaces',
          name: 'RS-232 & RS-485 Interfaces',
          description: 'Serial communication integration.',
          status: 'Engineering Capability',
          image: {
            src: '',
            alt: 'RS-232 and RS-485 serial communication integration',
            placeholderLabel: 'Project image to be added',
          },
          actionLabel: 'Discuss Your Requirement',
          actionHref: '',
        },
        {
          id: 'rf-mesh',
          name: 'RF Mesh',
          description: 'Wireless mesh communication development and integration.',
          status: 'Engineering Capability',
          image: {
            src: '',
            alt: 'RF Mesh wireless communication integration',
            placeholderLabel: 'Project image to be added',
          },
          actionLabel: 'Discuss Your Requirement',
          actionHref: '',
        },
        {
          id: 'lora',
          name: 'LoRa',
          description: 'LoRa-based connectivity for suitable applications.',
          status: 'Engineering Capability',
          image: {
            src: '',
            alt: 'LoRa-based industrial connectivity capability',
            placeholderLabel: 'Project image to be added',
          },
          actionLabel: 'Discuss Your Requirement',
          actionHref: '',
        },
        {
          id: 'gsm-gprs',
          name: 'GSM/GPRS',
          description: 'Cellular communication integration.',
          status: 'Engineering Capability',
          image: {
            src: '',
            alt: 'GSM and GPRS cellular communication integration',
            placeholderLabel: 'Project image to be added',
          },
          actionLabel: 'Discuss Your Requirement',
          actionHref: '',
        },
        {
          id: 'custom-iot-applications',
          name: 'Custom IoT Applications',
          description: 'Connected solutions developed around project requirements.',
          status: 'Engineering Capability',
          image: {
            src: '',
            alt: 'Custom Industrial IoT application engineering',
            placeholderLabel: 'Project image to be added',
          },
          actionLabel: 'Discuss Your Requirement',
          actionHref: '',
        },
      ],
    },
  ],
};
