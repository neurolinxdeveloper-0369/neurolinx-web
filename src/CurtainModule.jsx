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
      <div className="curtain-panel">
        <h3>Curtain Module</h3>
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
        <div className="curtain-touch-controls" role="group" aria-label="Curtain controls">
          <button type="button" data-curtain-action="open" aria-label="Open curtains" title="Open curtains" aria-pressed="false">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 12H3m4-4-4 4 4 4m7-4h7m-4-4 4 4-4 4"/></svg>
          </button>
          <button type="button" data-curtain-action="close" aria-label="Close curtains" title="Close curtains" aria-pressed="true">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h7m-4-4 4 4-4 4m15-4h-7m4-4-4 4 4 4"/></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
