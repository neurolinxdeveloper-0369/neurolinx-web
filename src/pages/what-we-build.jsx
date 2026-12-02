import CurtainModule from '../CurtainModule.jsx';

export default function WhatWeBuild() {
  return (
    <html lang={"en"}>
      <head>
        <meta charSet={"UTF-8"} />
        <meta name={"viewport"} content={"width=device-width, initial-scale=1.0"} />
        <title>{"What We Build | Neurolinx Global Private Limited"}</title>
        <meta name={"description"} content={"Discover Neurolinx's work across smart automation, energy systems, railway electronics, and industrial connectivity."} />
        <link rel={"preconnect"} href={"https://fonts.googleapis.com"} />
        <link rel={"preconnect"} href={"https://fonts.gstatic.com"} crossOrigin={""} />
        <link href={"https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Geist+Mono:wght@100..900&display=swap"} rel={"stylesheet"} />
        <link rel={"stylesheet"} href={"styles.css"} />
      </head>
      <body className={"theme-black"}>
        <header className={"navbar"}>
          <div className={"nav-container"}>
            <a href={"/#home"} className={"nav-logo"} aria-label={"Neurolinx Home"}>
              <img src={"assets/logo.png"} alt={"Neurolinx Logo"} className={"brand-logo"} />
            </a>
            <nav className={"nav-center"} aria-label={"Main Navigation"}>
              <div className={"nav-pills-wrap"}>
                <a href={"/#home"} className={"nav-item"}>{"Home"}</a>
                <span className={"nav-dot"} aria-hidden={"true"}>{"•"}</span>
                <a href={"/what-we-build"} className={"nav-item active"} aria-current={"page"}>{"What We Build"}</a>
                <span className={"nav-dot"} aria-hidden={"true"}>{"•"}</span>
                <a href={"/build-with-us"} className={"nav-item"}>{"Build With Us"}</a>
                <span className={"nav-dot"} aria-hidden={"true"}>{"•"}</span>
                <a href={"/our-work"} className={"nav-item"}>{"Our Work"}</a>
                <span className={"nav-dot"} aria-hidden={"true"}>{"•"}</span>
                <a href={"/whats-next"} className={"nav-item"}>{"What Next"}</a>
                <span className={"nav-dot"} aria-hidden={"true"}>{"•"}</span>
                <a href={"#footer"} className={"nav-item"}>{"Company"}</a>
              </div>
            </nav>
            <div className={"nav-right"}>
              <a href={"/build-with-us#enquiry"} className={"btn-dark-pill nav-cta-btn"}>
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
              <a href={"/#home"} className={"mobile-nav-item"}>{"Home"}</a>
              <a href={"/what-we-build"} className={"mobile-nav-item active"} aria-current={"page"}>{"What We Build"}</a>
              <a href={"/build-with-us"} className={"mobile-nav-item"}>{"Build With Us"}</a>
              <a href={"/our-work"} className={"mobile-nav-item"}>{"Our Work"}</a>
              <a href={"/whats-next"} className={"mobile-nav-item"}>{"What Next"}</a>
              <a href={"#footer"} className={"mobile-nav-item"}>{"Company"}</a>
            </div>
            <div className={"mobile-cta-wrap"}>
              <a href={"/build-with-us#enquiry"} className={"btn-dark-pill mobile-cta"}>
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
        <main className={"wwb-page"}>
          <section className={"hero-section"} aria-labelledby={"wwbHeroTitle"}>
            <div className={"hero-container"}>
              <div className={"hero-content-split"} id={"heroLayout"}>
                <div className={"hero-left"}>
                  <h1 className={"hero-heading"} id={"wwbHeroTitle"}>
                    <span className={"heading-line line-1"}>{"Engineering Intelligence Into"}</span>
                    <span className={"heading-line line-2"}>
                      {"Every "}
                      <span className={"highlight-red"}>{"Connection"}</span>
                    </span>
                  </h1>
                  <p className={"hero-subtext"}>{"\n              From smart buildings and energy management to railway safety, industrial IoT, and intelligent software.\n            "}</p>
                </div>
              </div>
            </div>
          </section>
          <section className={"what-we-build-heading-card wwb-page-showcase"} id={"product-showcase"} aria-label={"What We Build"}>
            <button className={"what-we-build-slide-control"} type={"button"} aria-label={"Swipe to see products: show energy modules"} hidden>
              <span>{"Swipe to see products"}</span>
              <span className={"what-we-build-slide-arrow"} aria-hidden={"true"}>{"→"}</span>
            </button>
            <div className={"what-we-build-products what-we-build-smartgang"} data-product-slide={""}>
              <iframe className={"smartgang-product-view"} src={"smartgang-8-switch-smart-control/dist/panel.html?layout=bottom"} title={"Interactive SmartGang eight-switch panel"} loading={"lazy"}></iframe>
            </div>
            <div className="what-we-build-products what-we-build-power-clamps energy-modules-showcase" data-product-slide="" hidden>
              <div className="energy-module-stage">
                <div className="product-view product-view-single-phase" data-product-view="" aria-label="Single-Phase Energy Module"></div>
                <div className="product-view product-view-three-phase" data-product-view="" aria-label="Three-Phase Energy Module"></div>
                <div className="energy-module-phone" id="energy-module-phone" hidden>
                  <div className="energy-module-phone-frame">
                    <div className="energy-module-phone-shell">
                      <div className="energy-module-phone-screen">
                        <div className="energy-module-dashboard">
                          <div className="energy-module-dashboard-art">
                            <img data-energy-screen="single" src="/assets/single-phase-meter-app.png" width="390" height="831"
                              alt="Single-phase energy monitoring dashboard" loading="lazy" />
                            <img data-energy-screen="three" src="/assets/three-phase-meter-app.svg" width="381" height="831"
                              alt="Three-phase energy monitoring dashboard" loading="lazy" hidden />
                          </div>
                        </div>
                        <div className="energy-module-phone-options" role="group" aria-label="Energy monitoring dashboard">
                          <button type="button" data-energy-phase="single" aria-pressed="true">Single-phase</button>
                          <button type="button" data-energy-phase="three" aria-pressed="false">Three-phase</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <button className="energy-module-pickup" type="button" data-energy-phone aria-expanded="false" aria-controls="energy-module-phone">
                Pick up phone
              </button>
            </div>
            <CurtainModule />
            <div className="what-we-build-products water-controller-slide" data-product-slide="" hidden>
              <div className="product-view product-view-water" data-product-view="" aria-label="Water Level Controller"></div>
            </div>
          </section>
        </main>
        <footer className={"site-footer home-footer"} id={"footer"}>
          <div className={"home-footer-brand"}>
            <a href={"/#home"} aria-label={"Neurolinx home"}>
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
              <a href={"/#what-we-build"}>{"Our Story"}</a>
              <a href={"/what-we-build"}>{"What We Build"}</a>
              <a href={"/our-work"}>{"Our Work"}</a>
              <a href={"/build-with-us"}>{"Build With Us"}</a>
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
        <script src={"script.js"}></script>
      </body>
    </html>
  );
}
