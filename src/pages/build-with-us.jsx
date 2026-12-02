export default function BuildWithUs() {
  return (
    <html lang={"en"}>
      <head>
        <meta charSet={"UTF-8"} />
        <meta name={"viewport"} content={"width=device-width, initial-scale=1.0"} />
        <title>{"Build With Us | Neurolinx Global Private Limited"}</title>
        <meta name={"description"} content={"Partner with Neurolinx to define custom hardware, connectivity, dashboards, and software for requirements that do not fit an existing product."} />
        <link rel={"preconnect"} href={"https://fonts.googleapis.com"} />
        <link rel={"preconnect"} href={"https://fonts.gstatic.com"} crossOrigin={""} />
        <link href={"https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Geist+Mono:wght@100..900&display=swap"} rel={"stylesheet"} />
        <link rel={"stylesheet"} href={"styles.css"} />
      </head>
      <body className={"theme-black"}>
        <header className={"navbar"}>
          <div className={"nav-container"}>
            <a href={"index.html#home"} className={"nav-logo"} aria-label={"Neurolinx Home"}>
              <img src={"assets/logo.png"} alt={"Neurolinx Logo"} className={"brand-logo"} />
            </a>
            <nav className={"nav-center"} aria-label={"Main Navigation"}>
              <div className={"nav-pills-wrap"}>
                <a href={"index.html#home"} className={"nav-item"}>{"Home"}</a>
                <span className={"nav-dot"} aria-hidden={"true"}>{"•"}</span>
                <a href={"what-we-build.html"} className={"nav-item"}>{"What We Build"}</a>
                <span className={"nav-dot"} aria-hidden={"true"}>{"•"}</span>
                <a href={"build-with-us.html"} className={"nav-item active"} aria-current={"page"}>{"Build With Us"}</a>
                <span className={"nav-dot"} aria-hidden={"true"}>{"•"}</span>
                <a href={"our-work.html"} className={"nav-item"}>{"Our Work"}</a>
                <span className={"nav-dot"} aria-hidden={"true"}>{"•"}</span>
                <a href={"whats-next.html"} className={"nav-item"}>{"What Next"}</a>
                <span className={"nav-dot"} aria-hidden={"true"}>{"•"}</span>
                <a href={"#footer"} className={"nav-item"}>{"Company"}</a>
              </div>
            </nav>
            <div className={"nav-right"}>
              <a href={"#enquiry"} className={"btn-dark-pill nav-cta-btn"}>
                <span className={"btn-text-roll"}>
                  <span className={"roll-text primary"}>{"Experience View"}</span>
                  <span className={"roll-text secondary"} aria-hidden={"true"}>{"Experience View"}</span>
                </span>
                <span className={"btn-red-arrow"} aria-hidden={"true"}>
                  <span className={"arrow-icon-roll"}>
                    <svg className={"arrow-svg primary"} width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                      <line x1={"5"} y1={"12"} x2={"19"} y2={"12"}></line>
                      <polyline points={"12 5 19 12 12 19"}></polyline>
                    </svg>
                    <svg className={"arrow-svg secondary"} width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                      <line x1={"5"} y1={"12"} x2={"19"} y2={"12"}></line>
                      <polyline points={"12 5 19 12 12 19"}></polyline>
                    </svg>
                  </span>
                </span>
              </a>
              <button className={"mobile-toggle"} id={"mobileToggle"} aria-label={"Toggle navigation menu"} aria-expanded={"false"}>
                <span className={"bar"}></span>
                <span className={"bar"}></span>
                <span className={"bar"}></span>
              </button>
            </div>
          </div>
          <div className={"mobile-menu"} id={"mobileMenu"}>
            <div className={"mobile-links"}>
              <a href={"index.html#home"} className={"mobile-nav-item"}>{"Home"}</a>
              <a href={"what-we-build.html"} className={"mobile-nav-item"}>{"What We Build"}</a>
              <a href={"build-with-us.html"} className={"mobile-nav-item active"} aria-current={"page"}>{"Build With Us"}</a>
              <a href={"our-work.html"} className={"mobile-nav-item"}>{"Our Work"}</a>
              <a href={"whats-next.html"} className={"mobile-nav-item"}>{"What Next"}</a>
              <a href={"#footer"} className={"mobile-nav-item"}>{"Company"}</a>
            </div>
            <div className={"mobile-cta-wrap"}>
              <a href={"#enquiry"} className={"btn-dark-pill mobile-cta"}>
                <span className={"btn-text-roll"}>
                  <span className={"roll-text primary"}>{"Experience View"}</span>
                  <span className={"roll-text secondary"} aria-hidden={"true"}>{"Experience View"}</span>
                </span>
                <span className={"btn-red-arrow"} aria-hidden={"true"}>
                  <span className={"arrow-icon-roll"}>
                    <svg className={"arrow-svg primary"} width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                      <line x1={"5"} y1={"12"} x2={"19"} y2={"12"}></line>
                      <polyline points={"12 5 19 12 12 19"}></polyline>
                    </svg>
                    <svg className={"arrow-svg secondary"} width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                      <line x1={"5"} y1={"12"} x2={"19"} y2={"12"}></line>
                      <polyline points={"12 5 19 12 12 19"}></polyline>
                    </svg>
                  </span>
                </span>
              </a>
            </div>
          </div>
        </header>
        <main className={"section-light wwb-page-main subpage-main"}>
          <div className={"texture-overlay"} aria-hidden={"true"}></div>
          <div className={"background-grid-lines"} aria-hidden={"true"}>
            <div className={"grid-line"}></div>
            <div className={"grid-line"}></div>
            <div className={"grid-line"}></div>
            <div className={"grid-line"}></div>
            <div className={"grid-line"}></div>
          </div>
          <div className={"wwb-page-container"}>
            <section className={"subpage-section bwu-section"} id={"build-with-us"} aria-labelledby={"bwuHeading"}>
              <div className={"bwu-split-layout"}>
                <div className={"bwu-intro-col"}>
                  <h1 className={"wwb-page-heading subpage-heading"} id={"bwuHeading"}>
                    {"\n              Your Challenge. "}
                    <span className={"highlight-red"}>{"Our Engineering."}</span>
                  </h1>
                  <div className={"subpage-lead-group"} id={"bwuIntroGroup"}>
                    <p className={"subpage-lead"}>{"Some requirements do not fit an existing product."}</p>
                    <p className={"subpage-lead"}>{"\n                You may need to connect an older machine, develop a custom controller, build a monitoring platform, or bring a new electronics concept to life.\n              "}</p>
                    <p className={"subpage-lead"}>{"\n                Bring us the requirement. We will work with you to define the hardware, connectivity, and software it needs.\n              "}</p>
                  </div>
                  <div className={"subpage-cta-wrap"}>
                    <a href={"?topic=Build%20With%20Us%20%E2%80%94%20Custom%20Engineering%20Project#enquiry"} className={"btn-dark-pill subpage-cta-btn"} id={"bwuPrimaryCta"}>
                      <span className={"btn-text-roll"}>
                        <span className={"roll-text primary"} data-cta-primary={""}>{"Discuss Your Project"}</span>
                        <span className={"roll-text secondary"} aria-hidden={"true"} data-cta-secondary={""}>{"Discuss Your Project"}</span>
                      </span>
                      <span className={"btn-red-arrow"} aria-hidden={"true"}>
                        <span className={"arrow-icon-roll"}>
                          <svg className={"arrow-svg primary"} width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                            <line x1={"5"} y1={"12"} x2={"19"} y2={"12"}></line>
                            <polyline points={"12 5 19 12 12 19"}></polyline>
                          </svg>
                          <svg className={"arrow-svg secondary"} width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                            <line x1={"5"} y1={"12"} x2={"19"} y2={"12"}></line>
                            <polyline points={"12 5 19 12 12 19"}></polyline>
                          </svg>
                        </span>
                      </span>
                    </a>
                  </div>
                </div>
                <div className={"bwu-services-grid"} id={"bwuServicesRoot"}></div>
              </div>
              <noscript>{"\n          <div class=\"wwb-noscript-notice\">\n            <p>\n              Enable JavaScript to view all engineering service cards, or discuss your requirement via\n              <a href=\"#enquiry\">our enquiry form</a>.\n            </p>\n          </div>\n        "}</noscript>
            </section>
            <section className={"wwb-enquiry-section"} id={"enquiry"} aria-labelledby={"wwbEnquiryHeading"}>
              <div className={"wwb-enquiry-card"}>
                <div className={"wwb-enquiry-info"}>
                  <div className={"wwb-intro-badge wwb-enquiry-badge"} aria-hidden={"true"}>
                    <span className={"badge-dot"}></span>
                    <span className={"badge-text"}>{"Enquiries & Custom Work"}</span>
                  </div>
                  <h2 className={"wwb-enquiry-heading"} id={"wwbEnquiryHeading"}>{"Discuss Your Requirement"}</h2>
                  <p className={"wwb-enquiry-lead"}>{"\n              Select any product, completed project, or engineering capability to prefill your requirement details, or send an enquiry directly to our team.\n            "}</p>
                  <div className={"wwb-direct-channels"}>
                    <div className={"wwb-channel-row"}>
                      <span className={"wwb-channel-label"}>{"Email"}</span>
                      <a href={"mailto:support@neurolinx.in"} className={"wwb-channel-link"}>{"support@neurolinx.in"}</a>
                    </div>
                    <div className={"wwb-channel-row"}>
                      <span className={"wwb-channel-label"}>{"Phone"}</span>
                      <div className={"wwb-channel-phones"}>
                        <a href={"tel:+917013486961"} className={"wwb-channel-link"}>{"+91 7013486961"}</a>
                        <span aria-hidden={"true"}>{"/"}</span>
                        <a href={"tel:+918074067851"} className={"wwb-channel-link"}>{"+91 8074067851"}</a>
                      </div>
                    </div>
                    <div className={"wwb-channel-row"}>
                      <span className={"wwb-channel-label"}>{"Office"}</span>
                      <span className={"wwb-channel-text"}>{"C12/A, Industrial Area, Kushaiguda, Hyderabad, Telangana 500062"}</span>
                    </div>
                  </div>
                </div>
                <form className={"wwb-enquiry-form"} id={"wwbEnquiryForm"}>
                  <div className={"wwb-form-field"}>
                    <label htmlFor={"wwbEnquiryTopic"} className={"wwb-form-label"}>{"Product, Project, or Capability"}</label>
                    <select id={"wwbEnquiryTopic"} name={"topic"} className={"wwb-form-control"}></select>
                  </div>
                  <div className={"wwb-form-row"}>
                    <div className={"wwb-form-field"}>
                      <label htmlFor={"wwbEnquiryName"} className={"wwb-form-label"}>{"Your Name"}</label>
                      <input id={"wwbEnquiryName"} name={"name"} type={"text"} className={"wwb-form-control"} required autoComplete={"name"} placeholder={"Full name"} />
                    </div>
                    <div className={"wwb-form-field"}>
                      <label htmlFor={"wwbEnquiryContact"} className={"wwb-form-label"}>{"Email or Phone"}</label>
                      <input id={"wwbEnquiryContact"} name={"contact"} type={"text"} className={"wwb-form-control"} required placeholder={"name@company.com or phone"} />
                    </div>
                  </div>
                  <div className={"wwb-form-field"}>
                    <label htmlFor={"wwbEnquiryNotes"} className={"wwb-form-label"}>{"Requirement Details"}</label>
                    <textarea id={"wwbEnquiryNotes"} name={"notes"} rows={"4"} className={"wwb-form-control wwb-form-textarea"} placeholder={"Share your project scope, environment, or application requirements..."}></textarea>
                  </div>
                  <div className={"wwb-form-actions"}>
                    <button type={"submit"} className={"btn-dark-pill wwb-enquiry-submit"}>
                      <span className={"btn-text-roll"}>
                        <span className={"roll-text primary"}>{"Send Email Enquiry"}</span>
                        <span className={"roll-text secondary"} aria-hidden={"true"}>{"Send Email Enquiry"}</span>
                      </span>
                      <span className={"btn-red-arrow"} aria-hidden={"true"}>
                        <span className={"arrow-icon-roll"}>
                          <svg className={"arrow-svg primary"} width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                            <line x1={"5"} y1={"12"} x2={"19"} y2={"12"}></line>
                            <polyline points={"12 5 19 12 12 19"}></polyline>
                          </svg>
                          <svg className={"arrow-svg secondary"} width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                            <line x1={"5"} y1={"12"} x2={"19"} y2={"12"}></line>
                            <polyline points={"12 5 19 12 12 19"}></polyline>
                          </svg>
                        </span>
                      </span>
                    </button>
                    <button type={"button"} id={"wwbCopyEnquiryBtn"} className={"wwb-secondary-btn"}>{"\n                Copy Enquiry Text\n              "}</button>
                  </div>
                  <p className={"wwb-form-status"} id={"wwbEnquiryStatus"} role={"status"} aria-live={"polite"}></p>
                </form>
              </div>
            </section>
          </div>
        </main>
        <footer className={"site-footer home-footer"} id={"footer"}>
          <div className={"home-footer-brand"}>
            <a href={"index.html#home"} aria-label={"Neurolinx home"}>
              <img src={"assets/logo.png"} alt={"Neurolinx Global Private Limited"} className={"footer-brand-logo"} />
            </a>
            <ul className={"home-footer-capabilities"} aria-label={"Capabilities"}>
              <li>{"Electronics & Automation"}</li>
              <li>{"Energy Intelligence"}</li>
              <li>{"Software & AI"}</li>
            </ul>
          </div>
          <div className={"home-footer-directory"}>
            <nav className={"home-footer-nav"} aria-label={"Footer"}>
              <a href={"index.html#what-we-build"}>{"Our Story"}</a>
              <a href={"what-we-build.html"}>{"What We Build"}</a>
              <a href={"our-work.html"}>{"Our Work"}</a>
              <a href={"build-with-us.html"}>{"Build With Us"}</a>
              <a href={"#footer-contact"}>{"Contact Us"}</a>
            </nav>
            <address className={"home-footer-contact"} id={"footer-contact"}>
              <div className={"home-footer-contact-links"}>
                <a href={"mailto:support@neurolinx.in"}>
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <rect x={"3"} y={"5"} width={"18"} height={"14"} rx={"2"}></rect>
                    <path d={"m4 7 8 6 8-6"}></path>
                  </svg>
                  {"\n            support@neurolinx.in\n          "}
                </a>
                <a href={"tel:+917013486961"}>
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <path d={"M7 3H4a1 1 0 0 0-1 1 17 17 0 0 0 17 17 1 1 0 0 0 1-1v-3l-5-2-2 2a13 13 0 0 1-7-7l2-2Z"}></path>
                  </svg>
                  {"\n            +91 7013486961\n          "}
                </a>
                <a href={"tel:+918074067851"}>
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <path d={"M7 3H4a1 1 0 0 0-1 1 17 17 0 0 0 17 17 1 1 0 0 0 1-1v-3l-5-2-2 2a13 13 0 0 1-7-7l2-2Z"}></path>
                  </svg>
                  {"\n            +91 8074067851\n          "}
                </a>
              </div>
              <span>{"C12/A, Industrial Area, Kushaiguda, Hyderabad, Secunderabad, Telangana 500062"}</span>
            </address>
            <p className={"home-footer-copyright"}>{"© 2026 Neurolinx Global Private Limited. All rights reserved."}</p>
          </div>
          <div className={"home-footer-wordmark"} aria-hidden={"true"}>{"Neurolinx"}</div>
        </footer>
        <script src={"what-we-build-data.js"}></script>
        <script src={"site-sections-data.js"}></script>
        <script src={"script.js"}></script>
      </body>
    </html>
  );
}
