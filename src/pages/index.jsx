export default function Index() {
  return (
    <html lang={"en"}>
      <head>
        <meta charSet={"UTF-8"} />
        <meta name={"viewport"} content={"width=device-width, initial-scale=1.0"} />
        <title>{"Neurolinx - From Raw Material to Market-Ready"}</title>
        <meta name={"description"} content={"From concept to production, we deliver high-quality, scalable, and cost-effective solutions tailored to your business needs."} />
        <link rel={"preconnect"} href={"https://fonts.googleapis.com"} />
        <link rel={"preconnect"} href={"https://fonts.gstatic.com"} crossOrigin={""} />
        <link href={"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,600&family=Geist:wght@100..900&family=Geist+Mono:wght@100..900&display=swap"} rel={"stylesheet"} />
        <link rel={"stylesheet"} href={"styles.css"} />
      </head>
      <body className={"theme-black"}>
        <header className={"navbar"}>
          <div className={"nav-container"}>
            <a href={"#"} className={"nav-logo"} aria-label={"Neurolinx Home"}>
              <img id={"logo-img"} src={"assets/logo.png"} alt={"Neurolinx Logo"} className={"brand-logo"} />
            </a>
            <nav className={"nav-center"} aria-label={"Main Navigation"}>
              <div className={"nav-pills-wrap"}>
                <a href={"#home"} className={"nav-item active"} aria-current={"page"}>{"Home"}</a>
                <span className={"nav-dot"} aria-hidden={"true"}>{"•"}</span>
                <a href={"/what-we-build"} className={"nav-item"}>{"What We Build"}</a>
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
              <a href={"#experience"} className={"btn-dark-pill nav-cta-btn"} aria-haspopup={"dialog"}>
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
              <a href={"#home"} className={"mobile-nav-item active"} aria-current={"page"}>{"Home"}</a>
              <a href={"/what-we-build"} className={"mobile-nav-item"}>{"What We Build"}</a>
              <a href={"/build-with-us"} className={"mobile-nav-item"}>{"Build With Us"}</a>
              <a href={"/our-work"} className={"mobile-nav-item"}>{"Our Work"}</a>
              <a href={"/whats-next"} className={"mobile-nav-item"}>{"What Next"}</a>
              <a href={"#footer"} className={"mobile-nav-item"}>{"Company"}</a>
            </div>
            <div className={"mobile-cta-wrap"}>
              <a href={"#experience"} className={"btn-dark-pill mobile-cta"} aria-haspopup={"dialog"}>
                <span className={"btn-text-roll"}>
                  <span className={"roll-text primary"}>{"Explore Demo"}</span>
                  <span className={"roll-text secondary"} aria-hidden={"true"}>{"Explore Demo"}</span>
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
        <main className={"hero-section"} id={"home"}>
          <div className={"hero-container"}>
            <div className={"hero-content-split"} id={"heroLayout"}>
              <div className={"hero-left"}>
                <h1 className={"hero-heading"}>
                  <span className={"heading-line line-1"}>{"Engineering Intelligence Into"}</span>
                  <span className={"heading-line line-2"}>
                    {"Every "}
                    <span className={"highlight-red"}>{"Connection"}</span>
                  </span>
                </h1>
                <p className={"hero-subtext"}>{"\n            From smart buildings and energy management to railway safety, industrial IoT, and intelligent software.\n          "}</p>
              </div>
            </div>
          </div>
        </main>
        <section className={"section-light"} id={"what-we-build"}>
          <div className={"texture-overlay"} aria-hidden={"true"}></div>
          <div className={"background-grid-lines"} aria-hidden={"true"}>
            <div className={"grid-line"}></div>
            <div className={"grid-line"}></div>
            <div className={"grid-line"}></div>
            <div className={"grid-line"}></div>
            <div className={"grid-line"}></div>
          </div>
          <div className={"section-light-container"}>
            <div className={"about-grid"}>
              <div className={"about-left"}>
                <p className={"section-badge"}>
                  <span className={"badge-dot"} aria-hidden={"true"}></span>
                  <span className={"badge-text"}>{"Our Story"}</span>
                </p>
                <p className={"purpose-statement"}>
                  <span className={"quote-line"}>{"“Our purpose is simple: make critical systems"}</span>
                  <span className={"quote-line"}>{"visible, reliable, efficient, and intelligent.”"}</span>
                </p>
              </div>
              <div className={"about-right"}>
                <h2 className={"about-heading"}>
                  <span className={"heading-line line-1"}>{"Driven by technology, backed"}</span>
                  <span className={"heading-line line-2"}>{"by experience, focused on"}</span>
                  <span className={"heading-line line-3"}>
                    <span className={"highlight-red"}>{"manufacturing"}</span>
                    {" excellence"}
                  </span>
                </h2>
                <p className={"about-description"}>
                  {"\n            We are an engineering-driven technology company specializing in "}
                  <strong>{"electronics, automation, communication, software, and intelligent systems"}</strong>
                  {". From smart home solutions and IoT devices to industrial communication, enterprise software, and railway safety systems, we develop innovative solutions for real-world challenges.\n          "}
                </p>
                <p className={"about-description"}>
                  {"\n            Today, we are advancing toward an integrated ecosystem of "}
                  <strong>{"hardware, cloud technology, AI, robotics, and custom silicon"}</strong>
                  {", shaping the future of intelligent automation.\n          "}
                </p>
                <div className={"about-actions"}>
                  <a href={"#about"} className={"btn-dark-pill btn-about-cta"}>
                    <span className={"btn-text-roll"}>
                      <span className={"roll-text primary"}>{"Learn More About Us"}</span>
                      <span className={"roll-text secondary"} aria-hidden={"true"}>{"Learn More About Us"}</span>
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
            </div>
          </div>
        </section>
        <section className={"section-light section-page-3"} id={"build-with-us"}>
          <div className={"texture-overlay"} aria-hidden={"true"}></div>
          <div className={"background-grid-lines"} aria-hidden={"true"}>
            <div className={"grid-line line-1"}></div>
            <div className={"grid-line line-2"}></div>
            <div className={"grid-line line-3"}></div>
            <div className={"grid-line line-4"}></div>
            <div className={"grid-line line-5"}></div>
          </div>
          <div className={"page-3-badges-top"}>
            <div className={"what-we-build-card-row"}>
              <div className={"what-we-build-heading-card"}>
                <div className={"what-we-build-card-header"}>
                  <h2 className={"section-badge"}>
                    <span className={"badge-dot"} aria-hidden={"true"}></span>
                    <span className={"badge-text"}>{"What We Build"}</span>
                  </h2>
                  <a href={"/what-we-build#product-showcase"} className={"btn-dark-pill btn-about-cta what-we-build-explore"}>
                    <span className={"btn-text-roll"}>
                      <span className={"roll-text primary"}>{"Explore More"}</span>
                      <span className={"roll-text secondary"} aria-hidden={"true"}>{"Explore More"}</span>
                    </span>
                    <span className={"btn-red-arrow"} aria-hidden={"true"}>
                      <span className={"arrow-icon-roll"}>
                        <svg className={"arrow-svg primary"} width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                          <path d={"M5 12h14m-7-7 7 7-7 7"}></path>
                        </svg>
                        <svg className={"arrow-svg secondary"} width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                          <path d={"M5 12h14m-7-7 7 7-7 7"}></path>
                        </svg>
                      </span>
                    </span>
                  </a>
                </div>
                <div className={"what-we-build-products what-we-build-smartgang"} data-product-slide={""}>
                  <iframe className={"smartgang-product-view"} src={"smartgang-8-switch-smart-control/dist/panel.html"} title={"Interactive SmartGang eight-switch panel"} loading={"lazy"}></iframe>
                </div>
                <div className={"what-we-build-products what-we-build-power-clamps"} data-product-slide={""} hidden>
                  <div className={"product-view product-view-single-phase"} data-product-view={""} aria-label={"Single-phase power clamp"}></div>
                  <div className={"product-view product-view-three-phase"} data-product-view={""} aria-label={"Three-phase power clamp"}></div>
                </div>
                <button className={"what-we-build-slide-control"} type={"button"} aria-label={"Swipe to see products: show power clamps"} hidden>
                  <span>{"Swipe to see products"}</span>
                  <span className={"what-we-build-slide-arrow"} aria-hidden={"true"}>{"→"}</span>
                </button>
              </div>
              <section className={"customer-choice-card"} id={"why-choose-us"} aria-labelledby={"customer-choice-heading"}>
                <div className={"customer-choice-header"}>
                  <p className={"customer-choice-tagline"}>
                    {"\n              Let’s"}
                    <br />
                    {"Create the"}
                    <br />
                    {"Extraordinary\n              "}
                    <strong className={"customer-choice-experience"}>
                      {"15+ years"}
                      <br />
                      {"in development"}
                    </strong>
                  </p>
                  <h2 id={"customer-choice-heading"}>
                    <span>{"Why"}</span>
                    <span>{"Choose"}</span>
                    <span className={"customer-choice-heading-last"}>
                      <span className={"customer-choice-outline"}>{"Us"}</span>
                      <span className={"customer-choice-heading-arrow"} aria-hidden={"true"}>
                        <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                          <path d={"M3 12h17m-7-7 7 7-7 7"}></path>
                        </svg>
                      </span>
                    </span>
                  </h2>
                </div>
                <svg width={"0"} height={"0"} aria-hidden={"true"} className={"customer-choice-icon-definitions"}>
                  <symbol id={"customer-choice-pointing-hand"} viewBox={"0 0 24 24"}>
                    <path d={"M5.5 11c2.6-.9 4.3-2.4 6-3.9a1.4 1.4 0 0 1 2 2L11.8 11h9.1a1.4 1.4 0 0 1 0 2.8h-6a1.4 1.4 0 0 1 .3 2.7 1.4 1.4 0 0 1-.7 2.6c-3.3 0-6.1-.3-9-1.6Z"}></path>
                    <rect x={"1.6"} y={"10.5"} width={"3.9"} height={"7.5"} rx={"1"}></rect>
                  </symbol>
                </svg>
                <div className={"customer-choice-blocks"}>
                  <div className={"customer-choice-block-wide"}>
                    <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                      <use href={"#customer-choice-pointing-hand"}></use>
                    </svg>
                    <span>{"One engineering partner from first design to manufacturing."}</span>
                  </div>
                  <div>
                    <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                      <use href={"#customer-choice-pointing-hand"}></use>
                    </svg>
                    <span>{"One Point of Contact"}</span>
                  </div>
                  <div>
                    <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                      <use href={"#customer-choice-pointing-hand"}></use>
                    </svg>
                    <span>{"Expertise Across Industries"}</span>
                  </div>
                  <div className={"customer-choice-block-tall"}>
                    <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                      <use href={"#customer-choice-pointing-hand"}></use>
                    </svg>
                    <span>{"Designed with assembly, testing, and production in mind."}</span>
                  </div>
                </div>
                <a className={"customer-choice-link"} href={"#what-we-build"}>
                  {"\n            More about our approach "}
                  <span aria-hidden={"true"}>{"→"}</span>
                </a>
              </section>
            </div>
          </div>
        </section>
        <section className={"who-we-serve-section"} id={"who-we-serve"} aria-labelledby={"who-we-serve-title"}>
          <div className={"who-we-serve-inner"}>
            <h2 id={"who-we-serve-title"}>
              {"Solutions for Every "}
              <span>{"Where!"}</span>
            </h2>
            <p>{"One Technology. Endless Possibilities."}</p>
            <div className={"solution-product-carousel"} aria-label={"Solutions products"} role={"group"}>
              <div className={"solution-product-dots"} role={"group"} aria-label={"Select a product slide"} hidden>
                <button type={"button"} aria-label={"Single-Phase Energy Module"} aria-controls={"solution-single-phase"} aria-current={"true"}>{"Single-Phase"}</button>
                <button type={"button"} aria-label={"Industrial Three-Phase Energy Module"} aria-controls={"solution-three-phase"}>{"Three-Phase"}</button>
                <button type={"button"} aria-label={"Gen Rail Module"} aria-controls={"solution-gen-rail"}>{"Gen Rail"}</button>
                <button type={"button"} aria-label={"Industrial Power Supplies and Drivers"} aria-controls={"solution-power-supplies"}>{"Power Supplies"}</button>
              </div>
              <article className={"solution-product-card solution-product-card-with-device"} id={"solution-single-phase"} aria-labelledby={"energy-meter-title"}>
                <div className={"solution-product-details"}>
                  <div className={"solution-product-copy"}>
                    <h3 id={"energy-meter-title"}>
                      {"Single-Phase"}
                      <br />
                      {"Energy Module"}
                    </h3>
                    <p>{"Accurately track single-phase energy use in homes, hotels, offices, and other commercial spaces. View detailed reports and get AI-assisted insights in the mobile app."}</p>
                  </div>
                </div>
                <div className={"solution-device-slot"}>
                  <img className={"solution-module-photo"} src={"assets/module-single-phase.jpg"} alt={"White single-phase energy module with two screw terminals on each side"} />
                  <figure className={"solution-app-phone"}>
                    <div className={"solution-phone-status"} aria-hidden={"true"}>
                      <span>{"9:41"}</span>
                      <span className={"solution-phone-island"}></span>
                      <svg viewBox={"0 0 38 10"} fill={"none"} aria-hidden={"true"}>
                        <path d={"M2 8V6m3 2V4m3 4V2m3 6V1m3 3a7 7 0 0 1 10 0m-8 2a4 4 0 0 1 6 0m-4 2a1.4 1.4 0 0 1 2 0m17-4v2"} stroke={"currentColor"} strokeWidth={"1.4"} strokeLinecap={"round"}></path>
                        <rect x={"26"} y={"2"} width={"9"} height={"6"} rx={"1"} stroke={"currentColor"}></rect>
                        <rect x={"27.5"} y={"3.5"} width={"6"} height={"3"} rx={"0.4"} fill={"currentColor"}></rect>
                      </svg>
                    </div>
                    <span className={"solution-phone-buttons"} aria-hidden={"true"}></span>
                    <span className={"solution-phone-power"} aria-hidden={"true"}></span>
                    <div className={"solution-app-screen"}>
                      <img src={"assets/single-phase-meter-app.png"} width={"390"} height={"831"} alt={"Single-phase energy monitoring app showing consumption, relay controls, and live readings"} />
                    </div>
                    <span className={"solution-phone-home"} aria-hidden={"true"}></span>
                  </figure>
                </div>
              </article>
              <article className={"solution-product-card solution-product-card-with-device"} id={"solution-three-phase"} aria-labelledby={"three-phase-title"} hidden>
                <div className={"solution-product-details"}>
                  <div className={"solution-product-copy"}>
                    <h3 id={"three-phase-title"}>{"Industrial Three-Phase Energy Module"}</h3>
                    <p>{"Monitor phase-to-phase voltage and power factor, get alerts for power factor and overcurrent, and switch individual phases on or off remotely from the app. View energy use and reports in the same app."}</p>
                  </div>
                </div>
                <div className={"solution-device-slot"}>
                  <img className={"solution-module-photo"} src={"assets/module-three-phase.jpg"} alt={"White industrial three-phase energy module"} />
                  <figure className={"solution-app-phone"}>
                    <div className={"solution-phone-status"} aria-hidden={"true"}>
                      <span>{"9:41"}</span>
                      <span className={"solution-phone-island"}></span>
                      <svg viewBox={"0 0 38 10"} fill={"none"} aria-hidden={"true"}>
                        <path d={"M2 8V6m3 2V4m3 4V2m3 6V1m3 3a7 7 0 0 1 10 0m-8 2a4 4 0 0 1 6 0m-4 2a1.4 1.4 0 0 1 2 0m17-4v2"} stroke={"currentColor"} strokeWidth={"1.4"} strokeLinecap={"round"}></path>
                        <rect x={"26"} y={"2"} width={"9"} height={"6"} rx={"1"} stroke={"currentColor"}></rect>
                        <rect x={"27.5"} y={"3.5"} width={"6"} height={"3"} rx={"0.4"} fill={"currentColor"}></rect>
                      </svg>
                    </div>
                    <span className={"solution-phone-buttons"} aria-hidden={"true"}></span>
                    <span className={"solution-phone-power"} aria-hidden={"true"}></span>
                    <div className={"solution-app-screen"}>
                      <img className={"solution-three-phase-screen"} src={"assets/three-phase-meter-app.svg"} width={"381"} height={"831"} alt={"Sample three-phase energy app showing phase voltages, power factor, and phase status"} />
                    </div>
                    <span className={"solution-phone-home"} aria-hidden={"true"}></span>
                  </figure>
                </div>
              </article>
              <article className={"solution-product-card solution-product-card-with-device solution-product-card-with-laptop"} id={"solution-gen-rail"} aria-labelledby={"gen-rail-title"} hidden>
                <div className={"solution-product-details"}>
                  <div className={"solution-product-copy"}>
                    <h3 id={"gen-rail-title"}>{"Gen Rail Module"}</h3>
                    <p>{"Monitor solar, wind, and hybrid power systems. Detect low output and power failures, track energy generation and battery status through the battery management system (BMS), and review demand, reports, and analytics in one dashboard. Contact support anytime, 24/7."}</p>
                  </div>
                </div>
                <div className={"solution-device-slot"}>
                  <img className={"solution-module-photo"} src={"assets/module-gen-rail.jpg"} alt={"White Gen Rail monitoring module with DIN-rail terminals"} />
                  <img className={"solution-rms-laptop"} src={"assets/rms-laptop-photo.jpg"} width={"720"} height={"540"} alt={"Laptop showing an RMS wind and solar generation dashboard preview"} />
                </div>
              </article>
              <article className={"solution-product-card"} id={"solution-power-supplies"} aria-labelledby={"power-supply-title"} hidden>
                <div className={"solution-product-copy"}>
                  <h3 id={"power-supply-title"}>{"Industrial Power Supplies & Drivers"}</h3>
                  <p>{"AC-to-DC power supplies, DC-to-DC drivers, and buck converters for industrial equipment, with built-in safety features and surge protection up to 3 kV."}</p>
                </div>
                <div className={"solution-pcb-gallery"}>
                  <figure className={"solution-pcb-tile"}>
                    <img src={"assets/pcb-ac-dc.jpg"} alt={""} />
                    <figcaption>{"230 V AC → 5 V DC"}</figcaption>
                  </figure>
                  <figure className={"solution-pcb-tile"}>
                    <img src={"assets/pcb-dc-dc.jpg"} alt={""} />
                    <figcaption>{"24 V DC → 24 V DC"}</figcaption>
                  </figure>
                  <figure className={"solution-pcb-tile"}>
                    <img src={"assets/pcb-buck.jpg"} alt={""} />
                    <figcaption>{"DC-to-DC buck converter"}</figcaption>
                  </figure>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className={"home-work"} id={"our-work"} aria-labelledby={"home-work-title"}>
          <div className={"home-work-inner"}>
            <header className={"home-work-header"}>
              <h2 id={"home-work-title"}>{"Our Work"}</h2>
              <a href={"/our-work"}>
                {"View more projects "}
                <span aria-hidden={"true"}>{"↗"}</span>
              </a>
            </header>
            <ul className={"home-work-grid"}>
              <li>
                <div className="home-work-project-images">
                  <img src="/assets/fogpass-gps-control-panel.png"
                    alt="FogPass railway GPS control panel with a blue display and silver mounting bracket"
                    width="1448" height="1086" loading="lazy" decoding="async" />
                  <img src="/assets/fogpass-route-display.png"
                    alt="Neurolinx FogPass tablet dashboard showing railway signals and distances"
                    width="1672" height="941" loading="lazy" decoding="async" />
                </div>
                <span>{"Railway electronics"}</span>
                <h3>{"Fog PASS 2.0 & 3.0"}</h3>
                <p>{"Developed two versions of Fog PASS for railway operations in fog and low visibility."}</p>
              </li>
              <li>
                <span>{"Renewable energy"}</span>
                <h3>{"Solar & Wind Generation Monitoring"}</h3>
                <p>{"Designed hardware to monitor AC energy generation from solar and wind systems, with GSM, Wi-Fi, Ethernet, RS-485, and RS-232 connectivity."}</p>
              </li>
            </ul>
            <div className="home-work-carousel" role="region" aria-label="More projects">
              <ul className="home-work-track" tabIndex={0} aria-label="Projects">
                <li>
                  <span>{"Energy intelligence"}</span>
                  <h3>{"Industrial Energy Metering"}</h3>
                  <p>{"Developed industrial-grade single-phase and three-phase metering with a dashboard and support for RS-232, RS-485, IR, Ethernet, GSM, and Wi-Fi."}</p>
                </li>
                <li>
                  <span>{"Infrastructure automation"}</span>
                  <h3>{"LoRa Streetlight Automation"}</h3>
                  <p>{"Developed solar-compatible streetlight controls with power monitoring, remote on/off switching, and scheduled operation over LoRa."}</p>
                </li>
                <li>
                  <span>{"Wireless controls"}</span>
                  <h3>{"Long-Range RF & LoRa Switching"}</h3>
                  <p>{"Developed a wireless system for changing switch states over distances of at least 2 km."}</p>
                </li>
                <li>
                  <span>{"Electrical sensing"}</span>
                  <h3>{"Non-Contact Voltage Detector"}</h3>
                  <p>{"Developed a sensing channel for detecting the presence of an energized phase without direct electrical contact."}</p>
                </li>
                <li>
                  <span>{"Railway electronics"}</span>
                  <h3>{"Locomotive Signal Exchanger"}</h3>
                  <p>{"Developed a locomotive-mounted unit with red and green indications and simple controls."}</p>
                </li>
                <li>
                  <span>{"Power electronics"}</span>
                  <h3>{"150 W AC/DC Power Card"}</h3>
                  <p>{"Designed a single board that accepts 240 V AC or 110 V DC and supports 24 V, 12 V, or 5 V DC outputs, with a 5 A output rating."}</p>
                </li>
              </ul>
              <div className="home-work-controls" hidden>
                <button type="button" data-work-step="-1" aria-label="Previous projects"><span aria-hidden="true">&#8592;</span></button>
                <button type="button" data-work-step="1" aria-label="Next projects"><span aria-hidden="true">&#8594;</span></button>
              </div>
            </div>
          </div>
        </section>
        <footer className={"site-footer home-footer"} id={"footer"}>
          <div className={"home-footer-brand"}>
            <a href={"#home"} aria-label={"Neurolinx home"}>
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
              <a href={"#what-we-build"}>{"Our Story"}</a>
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
        <dialog className={"experience-dialog"} id={"experience"} aria-labelledby={"experience-title"}>
          <header className={"experience-header"}>
            <h2 id={"experience-title"}>{"Modern Apartment"}</h2>
            <form method={"dialog"}>
              <button type={"submit"} autoFocus aria-label={"Close Experience View"}>{"×"}</button>
            </form>
          </header>
          <p className={"experience-rotate-hint"} role={"status"} hidden>{"Rotate your phone to landscape to explore the apartment."}</p>
          <div className={"experience-room-view"} role={"group"} aria-label={"3D view"}>
            <p className={"experience-load-status"} role={"status"}>{"Loading apartment model…"}</p>
            <div className={"experience-living-actions"} role={"group"} aria-label={"Room actions"} hidden>
              <button type={"button"} data-panel-view={""} hidden>
                {"Control here "}
                <span aria-hidden={"true"}>{"↗"}</span>
              </button>
              <button type={"button"} data-pick-phone={""}>{"Pick up phone"}</button>
              <button type={"button"} data-pick-remote={""}>{"Pick up remote"}</button>
            </div>
            <button type={"button"} className={"experience-put-phone"} data-put-phone={""} hidden>{"Put down phone"}</button>
            <section className={"experience-phone-app"} aria-label={"Smart Home phone"} hidden></section>
            <section className={"experience-held-remote"} aria-label={"Handheld IR remote"} hidden>
              <header>
                <button type={"button"} data-remote-power={""} aria-label={"Turn off all room switches"} title={"All off"}>{"⏻"}</button>
                <strong data-remote-title={""}></strong>
                <button type={"button"} data-put-remote={""} aria-label={"Put down remote"} title={"Put down remote"}>{"×"}</button>
              </header>
              <div className={"experience-app-tools experience-app-remote"} data-remote-switches={""}></div>
            </section>
            <div className={"experience-room-selector"} role={"group"} aria-label={"Room camera views"} hidden>
              <button type={"button"} data-room-step={"-1"} aria-label={"Previous room"}>{"‹"}</button>
              <select aria-label={"Choose a room"}>
                <option value={"living"}>{"Living Area"}</option>
                <option value={"kitchen"}>{"Kitchen"}</option>
                <option value={"work"}>{"Work Area"}</option>
                <option value={"bedroom"}>{"Bedroom"}</option>
              </select>
              <button type={"button"} data-room-step={"1"} aria-label={"Next room"}>{"›"}</button>
            </div>
          </div>
          <div className={"experience-tour-tools"} hidden>
            <div className={"experience-tour-directions"}>
              <button type={"button"} data-alexa={""} aria-pressed={"false"}>{"Alexa off"}</button>
              <span role={"status"} data-alexa-status={""}></span>
            </div>
            <span id={"experience-tour-hint"}>{"WASD or arrow keys to walk · Scroll to move forward or back · Drag to look · Esc to exit"}</span>
            <div className={"experience-tour-directions"} role={"group"} aria-label={"Walk around the room"}>
              <button type={"button"} data-walk={"left"} aria-label={"Walk left"}>{"←"}</button>
              <button type={"button"} data-walk={"forward"} aria-label={"Walk forward"}>{"↑"}</button>
              <button type={"button"} data-walk={"back"} aria-label={"Walk backward"}>{"↓"}</button>
              <button type={"button"} data-walk={"right"} aria-label={"Walk right"}>{"→"}</button>
            </div>
            <div className={"experience-tour-directions"}>
              <a href={"https://sketchfab.com/3d-models/modern-apartment-1fbb649cd6624f2bb7b7d6e30c6533a5"} target={"_blank"} rel={"noopener noreferrer"}>{"Model by Visthétique"}</a>
              <a href={"https://creativecommons.org/licenses/by/4.0/"} target={"_blank"} rel={"noopener noreferrer"}>{"CC BY 4.0"}</a>
              <button type={"button"} data-reset-view={""}>{"Reset view"}</button>
            </div>
          </div>
        </dialog>
        <script src={"script.js"}></script>
        <script type={"importmap"}>{"{\"imports\":{\"three\":\"./node_modules/three/build/three.module.js\"}}"}</script>
        <script type={"module"} src={"experience-room.js"}></script>
      </body>
    </html>
  );
}
