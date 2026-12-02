export default function WhatsNext() {
  return (
    <html lang={"en"}>
      <head>
        <meta charSet={"UTF-8"} />
        <meta name={"viewport"} content={"width=device-width, initial-scale=1.0"} />
        <title>{"What’s Next | Neurolinx Global Private Limited"}</title>
        <meta name={"description"} content={"Explore Neurolinx’s future direction extending electronics, connectivity, and software into AI, robotics, and semiconductor chip design."} />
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
                <a href={"build-with-us.html"} className={"nav-item"}>{"Build With Us"}</a>
                <span className={"nav-dot"} aria-hidden={"true"}>{"•"}</span>
                <a href={"our-work.html"} className={"nav-item"}>{"Our Work"}</a>
                <span className={"nav-dot"} aria-hidden={"true"}>{"•"}</span>
                <a href={"whats-next.html"} className={"nav-item active"} aria-current={"page"}>{"What Next"}</a>
                <span className={"nav-dot"} aria-hidden={"true"}>{"•"}</span>
                <a href={"#footer"} className={"nav-item"}>{"Company"}</a>
              </div>
            </nav>
            <div className={"nav-right"}>
              <a href={"build-with-us.html#enquiry"} className={"btn-dark-pill nav-cta-btn"}>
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
              <a href={"build-with-us.html"} className={"mobile-nav-item"}>{"Build With Us"}</a>
              <a href={"our-work.html"} className={"mobile-nav-item"}>{"Our Work"}</a>
              <a href={"whats-next.html"} className={"mobile-nav-item active"} aria-current={"page"}>{"What Next"}</a>
              <a href={"#footer"} className={"mobile-nav-item"}>{"Company"}</a>
            </div>
            <div className={"mobile-cta-wrap"}>
              <a href={"build-with-us.html#enquiry"} className={"btn-dark-pill mobile-cta"}>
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
            <section className={"subpage-section wn-section"} id={"whats-next"} aria-labelledby={"wnHeading"}>
              <div className={"wn-header-band"}>
                <div className={"wn-header-copy"}>
                  <h1 className={"wwb-page-heading subpage-heading"} id={"wnHeading"}>
                    {"\n              The Next Chapter of "}
                    <span className={"highlight-red"}>{"Our Engineering Story."}</span>
                  </h1>
                  <div className={"subpage-lead-group"} id={"wnIntroGroup"}>
                    <p className={"subpage-lead"}>{"\n                Our next direction builds on the work already underway across electronics, connectivity, and software.\n              "}</p>
                    <p className={"subpage-lead"}>{"\n                We are preparing to extend that foundation into AI, robotics, and semiconductor design.\n              "}</p>
                  </div>
                </div>
                <div className={"wn-header-cta"}>
                  <a href={"build-with-us.html?topic=What%E2%80%99s%20Next%20%E2%80%94%20Future%20Engineering%20Initiatives#enquiry"} className={"btn-dark-pill subpage-cta-btn"} id={"wnPrimaryCta"}>
                    <span className={"btn-text-roll"}>
                      <span className={"roll-text primary"} data-cta-primary={""}>{"Explore What’s Next"}</span>
                      <span className={"roll-text secondary"} aria-hidden={"true"} data-cta-secondary={""}>{"Explore What’s Next"}</span>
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
              <div className={"wn-initiatives-grid"} id={"whatsNextInitiativesRoot"}></div>
              <noscript>{"\n          <div class=\"wwb-noscript-notice\">\n            <p>\n              Enable JavaScript to view our future initiative cards, or get in touch via\n              <a href=\"build-with-us.html#enquiry\">our enquiry form</a>.\n            </p>\n          </div>\n        "}</noscript>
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
        <script src={"site-sections-data.js"}></script>
        <script src={"script.js"}></script>
      </body>
    </html>
  );
}
