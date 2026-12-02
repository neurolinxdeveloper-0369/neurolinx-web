function CurtainSettings() {
  return (
    <>
      <label className="curtain-model-picker">
        <span>Model</span>
        <select data-curtain-model="">
          <option value="track">Motorized track</option>
          <option value="retrofit">Existing rod retrofit</option>
        </select>
      </label>
      <label className="curtain-model-picker">
        <span>Opening</span>
        <select data-curtain-opening="">
          <option value="single">Single side</option>
          <option value="split">Two sides</option>
        </select>
      </label>
    </>
  );
}

export default function CurtainModule() {
  return (
    <section className="what-we-build-products curtain-module" data-product-slide="" data-curtain-module="" aria-label="Curtain Module" hidden>
      <div className="curtain-scene" aria-hidden="true">
        <div className="curtain-window"></div>
        <div className="curtain-fabric curtain-fabric-right"></div>
        <div className="curtain-fabric curtain-fabric-left"></div>
        <div className="curtain-track"></div>
        <div className="curtain-motor curtain-motor-right"></div>
        <div className="curtain-motor curtain-motor-left"></div>
      </div>
      <div className="curtain-control-stack">
        <div className="curtain-panel" data-curtain-main-controls="">
          <h3>Curtain Module</h3>
          <CurtainSettings />
          <div className="curtain-touch-controls" role="group" aria-label="Curtain controls">
            <button type="button" data-curtain-action="open" aria-label="Open curtains" title="Open curtains" aria-pressed="false">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 12H3m4-4-4 4 4 4m7-4h7m-4-4 4 4-4 4"/></svg>
            </button>
            <button type="button" data-curtain-action="close" aria-label="Close curtains" title="Close curtains" aria-pressed="true">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h7m-4-4 4 4-4 4m15-4h-7m4-4-4 4 4 4"/></svg>
            </button>
          </div>
        </div>
        <div className="curtain-phone" id="curtain-phone" hidden>
          <div className="curtain-phone-screen">
            <div className="curtain-phone-status" aria-hidden="true">
              <span>9:41</span><span>▮▮▮</span>
            </div>
            <div className="curtain-phone-content">
              <strong>Curtains</strong>
              <CurtainSettings />
              <div className="curtain-accessory-actions" role="group" aria-label="Phone curtain controls">
                <button type="button" data-curtain-action="open" aria-pressed="false">Open</button>
                <button type="button" data-curtain-action="close" aria-pressed="true">Close</button>
              </div>
            </div>
          </div>
        </div>
        <div className="curtain-remote" id="curtain-remote" hidden>
          <strong>IR Remote</strong>
          <CurtainSettings />
          <div className="curtain-accessory-actions" role="group" aria-label="Remote curtain controls">
            <button type="button" data-curtain-action="open" aria-pressed="false">Open</button>
            <button type="button" data-curtain-action="close" aria-pressed="true">Close</button>
          </div>
        </div>
      </div>
      <div className="curtain-accessory-toggles">
        <button type="button" data-curtain-accessory="phone" aria-expanded="false" aria-controls="curtain-phone">Pick up phone</button>
        <button type="button" data-curtain-accessory="remote" aria-expanded="false" aria-controls="curtain-remote">Pick up remote</button>
      </div>
    </section>
  );
}
