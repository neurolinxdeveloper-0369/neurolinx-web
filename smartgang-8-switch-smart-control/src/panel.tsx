import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Switch3DScene, type FaceplateOverlay } from './components/Switch3DScene.tsx';
import { ControlDock3D } from './components/ControlDock3D.tsx';
import { playSwitchClickSound } from './utils/audioFeedback.ts';
import { getPanelIconPath } from './utils/proceduralTextures.ts';
import type { SwitchFinish } from './utils/switchLogic.ts';
import { INITIAL_GANGS, toggleGangState } from './utils/switchLogic.ts';
import './index.css';
import appPreview from './touch-panel-app.jpg';

const MODULE_DIMENSIONS = {
  '2M': [85, 85, 25],
  '4M': [144, 89, 25],
  '8M Horizontal': [235, 85, 25],
  '8M Square': [145, 145, 25],
  '16M': [235, 160, 25],
} as const;
type Module = keyof typeof MODULE_DIMENSIONS | 'Custom';
type Dimensions = readonly [number, number, number];

const APP_SWITCHES = [
  { name: 'Light 1', icon: 'lightbulb' },
  { name: 'TV', icon: 'tv' },
  { name: 'Fan 1', icon: 'fan' },
  { name: 'Light 2', icon: 'lightbulb' },
  { name: 'Ceiling Light', icon: 'lamp' },
  { name: 'Light 3', icon: 'lightbulb' },
  { name: 'Hall Center Light', icon: 'sparkles' },
  { name: 'Fan 2', icon: 'fan' },
] as const;
const MODULE_SWITCH_COUNTS = { '2M': 2, '4M': 4, '8M Horizontal': 8, '8M Square': 8, '16M': 16 } as const;
const DEFAULT_SHOWCASE_ZOOM = 60;
const PANEL_VIEWS = ['Top View', 'Left View', 'Bottom View', 'Front View'] as const;

function SmartGangPanel() {
  const layout = new URLSearchParams(window.location.search).get('layout');
  const bottomDock = layout === 'bottom';
  const previewOnly = layout === 'preview';
  const [view, setView] = useState<(typeof PANEL_VIEWS)[number] | '3D'>('Front View');
  const [gangs, setGangs] = useState(() => bottomDock ? [...INITIAL_GANGS, ...INITIAL_GANGS].map((gang, index) => {
    const { name, icon } = APP_SWITCHES[index % APP_SWITCHES.length];
    return { ...gang, id: index + 1, name: index < APP_SWITCHES.length ? name : `${name} B`, icon, isOn: false };
  }) : INITIAL_GANGS);
  const [moduleSize, setModuleSize] = useState<Module>('8M Horizontal');
  const [minimumModule, setMinimumModule] = useState<Exclude<Module, 'Custom'>>('8M Horizontal');
  const [customDimensions, setCustomDimensions] = useState(['235', '85']);
  const [appliedDimensions, setAppliedDimensions] = useState<Dimensions>(MODULE_DIMENSIONS['8M Horizontal']);
  const [dimensionError, setDimensionError] = useState('');
  const [minWidth, minHeight, fixedDepth] = MODULE_DIMENSIONS[minimumModule];
  const dimensions = moduleSize === 'Custom' ? appliedDimensions : MODULE_DIMENSIONS[moduleSize];
  const switchCount = bottomDock ? MODULE_SWITCH_COUNTS[minimumModule] : INITIAL_GANGS.length;
  const visibleGangs = gangs.slice(0, switchCount);
  const [width, height] = dimensions;
  const activeCount = visibleGangs.filter((gang) => gang.isOn).length;
  const [finish, setFinish] = useState<SwitchFinish>('obsidian');
  const [explodedFactor, setExplodedFactor] = useState(0);
  const [showLayerSeparation, setShowLayerSeparation] = useState(false);
  const [cameraPreset, setCameraPreset] = useState<'front' | 'isometric' | 'side' | 'macro'>('isometric');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [resetVersion, setResetVersion] = useState(0);
  const [phonePickedUp, setPhonePickedUp] = useState(false);
  const [remotePickedUp, setRemotePickedUp] = useState(false);
  const hasAccessory = phonePickedUp || remotePickedUp;
  const [controlsCollapsed, setControlsCollapsed] = useState(() => bottomDock || previewOnly || window.innerWidth < 460);
  const [artwork, setArtwork] = useState<{ image: HTMLImageElement; name: string } | null>(null);
  const [artworkError, setArtworkError] = useState('');
  const [faceplateOverlay, setFaceplateOverlay] = useState<FaceplateOverlay>('dark');
  const artworkSelection = useRef(0);
  const canUseArtwork = finish === 'obsidian';

  useEffect(() => {
    if (bottomDock) {
      window.parent.postMessage({ type: 'smartgang-view', is3D: view === '3D' }, window.location.origin);
    }
  }, [bottomDock, view]);

  async function selectArtwork(file: File) {
    const selection = ++artworkSelection.current;
    setArtworkError('');
    const url = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      if (selection === artworkSelection.current) setArtwork({ image, name: file.name });
    } catch {
      if (selection === artworkSelection.current) setArtworkError('Could not open that image. Try a PNG, JPEG, or WebP file.');
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  function toggleGang(id: number) {
    const gang = gangs.find((item) => item.id === id);
    if (!gang) return;
    playSwitchClickSound(!gang.isOn, soundEnabled);
    setGangs((current) => toggleGangState(current, id));
  }

  const showcaseControls = bottomDock && (
    <aside className="showcase-config" aria-label="3D controls">
      <h2>3D Controls</h2>
      <label>
        Module size
        <select value={minimumModule} onChange={(event) => {
          const size = event.target.value as keyof typeof MODULE_DIMENSIONS;
          setMinimumModule(size);
          setModuleSize(size);
        }}>
          <option value="2M">2M</option>
          <option value="4M">4M</option>
          <option value="8M Horizontal">8M Rectangular</option>
          <option value="8M Square">8M Square</option>
          <option value="16M">16M</option>
        </select>
      </label>
      <output aria-label="Module dimensions">{dimensions.join(' × ')} mm</output>
      <button type="button" aria-pressed={view === '3D' && showLayerSeparation} onClick={() => {
        setExplodedFactor(0);
        setCameraPreset('isometric');
        setShowLayerSeparation(true);
        setView('3D');
      }}>Exploded view</button>
      {view === '3D' && showLayerSeparation && (
        <label>
          Layer Separation
          <input type="range" min="0" max="100" value={Math.round(explodedFactor * 100)}
            aria-valuetext={`${Math.round(explodedFactor * 100)}%`}
            onChange={(event) => setExplodedFactor(Number(event.target.value) / 100)} />
          <output>{Math.round(explodedFactor * 100)}%</output>
        </label>
      )}
      <label>
        Choose faceplate image
        <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => {
          const file = event.currentTarget.files?.[0];
          event.currentTarget.value = '';
          if (file) {
            void selectArtwork(file);
            setExplodedFactor(0);
            setView('3D');
          }
        }} />
      </label>
      {artwork && <button type="button" onClick={() => {
        artworkSelection.current++;
        setArtwork(null);
        setArtworkError('');
      }}>Remove image</button>}
      {artworkError && <p role="alert">{artworkError}</p>}
    </aside>
  );

  if (bottomDock && view !== '3D') {
    const frontView = view === 'Front View';
    const scale = Math.min(350 / width, 206 / height);
    const drawingWidth = width * scale;
    const drawingHeight = height * scale;
    const left = (400 - drawingWidth) / 2;
    const top = (260 - drawingHeight) / 2;
    const columns = switchCount <= 4 ? 2 : 4;
    const rows = Math.ceil(switchCount / columns);
    const iconSize = Math.min(26, drawingWidth / columns * 0.5, drawingHeight / rows * 0.56);
    const outputLabels = visibleGangs.map((_, index) => `L${index + 1}`);
    const sideOutputWidth = switchCount === 16 ? 113 : 76;

    return (
      <main className="panel-view-layout panel-view-configured">
        {frontView ? (
          <svg className="panel-orthographic" viewBox="0 0 400 260" role="group" aria-label={`${view} of the touch panel`}>
            <defs>
              <linearGradient id="panel-glass" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop stopColor="#31343a" />
                <stop offset="32%" stopColor="#181a1d" />
                <stop offset="63%" stopColor="#25272b" />
                <stop offset="100%" stopColor="#090a0c" />
              </linearGradient>
              <linearGradient id="panel-trim" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop stopColor="#767d89" />
                <stop offset="48%" stopColor="#242831" />
                <stop offset="100%" stopColor="#555d69" />
              </linearGradient>
            </defs>
            <rect x={left} y={top + 2} width={drawingWidth} height={drawingHeight} rx="2" fill="url(#panel-trim)" />
            <rect x={left} y={top} width={drawingWidth} height={drawingHeight} rx="2" fill="url(#panel-glass)" stroke="#5a5f67" strokeWidth="0.65" />
            {switchCount === 16 && <path d={`M${left} 130h${drawingWidth}`} stroke="#090b0e" strokeWidth="3" />}
            {visibleGangs.map(({ id, name, isOn }, index) => {
              const x = left + (index % columns + 0.5) * drawingWidth / columns;
              const y = top + (Math.floor(index / columns) + 0.5) * drawingHeight / rows;
              return (
                <g key={id} className="panel-orthographic-switch" role="button" tabIndex={0}
                  aria-label={name} aria-pressed={isOn} onClick={() => toggleGang(id)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      toggleGang(id);
                    }
                  }}>
                  <circle cx={x} cy={y} r={iconSize * 0.74} fill="transparent" />
                  <path d={getPanelIconPath(id)} fill={isOn ? '#429bff' : '#fff'} fillRule="evenodd"
                    transform={`translate(${x - iconSize / 2} ${y - iconSize / 2}) scale(${iconSize / 24})`} />
                </g>
              );
            })}
          </svg>
        ) : view === 'Top View' ? (
          <svg className="panel-orthographic" viewBox="0 0 400 260" role="img" aria-label="Top edge of the touch panel">
            <rect x={left} y="109" width={drawingWidth} height="42" rx="3" fill="#202228" stroke="#5a5f67" />
            <rect x={left} y="109" width={drawingWidth} height="5" rx="2" fill="#747d8a" />
            <rect x={left + drawingWidth * 0.08} y="119" width={drawingWidth * 0.84} height="26" rx="2" fill="#131417" stroke="#34363c" />
          </svg>
        ) : view === 'Left View' ? (
          <svg className="panel-orthographic" viewBox="0 0 400 260" role="img" aria-label={`Left view with PH and N inputs and ${switchCount} outputs, L1 through L${switchCount}`}>
            <g transform={'translate(' + (200 - drawingWidth / 331 * 212.5) + ' 0) scale(' + drawingWidth / 331 + ' 1)'}>
            <path d="M47 151 362 151 378 169 64 169Z" fill="#242424" stroke="#555555" />
            <path d="M64 169H378V179H64Q62 179 60 177L47 159V151Z" fill="#101010" stroke="#383838" />
            <path d="M82 96 325 96 349 113H104Z" fill="#303030" stroke="#565656" />
            <path d="M82 96 104 113V164L82 147Z" fill="#151515" stroke="#3b3b3b" />
            <path d="M104 113H349V164H104Z" fill="#1c1c1c" stroke="#484848" />
            <path d={`M118 104H144L151 109H125ZM203 104h${sideOutputWidth - 4}l8 5H210Z`} fill="#090909" />
            <rect x="132" y="120" width="25" height="22" rx="1" fill="#050505" stroke="#464646" />
            <rect x="213" y="120" width={sideOutputWidth} height="22" rx="1" fill="#050505" stroke="#464646" />
              {[
                { x: 132, width: 25, labels: ['PH', 'N'] },
                { x: 213, width: sideOutputWidth, labels: outputLabels },
              ].map(({ x, width, labels }) => labels.map((label, index) => {
                const pitch = (width - 2) / labels.length;
                const center = x + 1 + (index + 0.5) * pitch;
                return (
                  <g key={label}>
                    <rect x={center - pitch / 2} y="123" width={pitch - 0.5} height="16" rx="0.6" fill="#477d42" />
                    <circle cx={center} cy="128" r="2.6" fill="#c0c7cb" stroke="#535b60" strokeWidth="0.45" />
                    <path d={'M' + (center - 1.5) + ' 129.5l3-3'} stroke="#333940" strokeWidth="0.75" />
                    <rect x={center - 1.8} y="133" width="3.6" height="3.4" rx="0.6" fill="#111710" />
                    <text x={center} y="148" fill="#f2f3f4" fontSize={Math.min(5.3, pitch / 2)} fontWeight="700" textAnchor="middle">{label}</text>
                  </g>
                );
              }))}
            </g>
            <g fill="#343944" stroke="#69707b" strokeWidth="1">
              <path d={'M' + left + ' 187v17m0-7h' + drawingWidth + 'm0-10v17'} fill="none" />
              <path d={'M' + (left - 11) + ' 96h7m-4 0v83m-3 0h7'} fill="none" />
              <text x="200" y="222" textAnchor="middle" fontSize="12" stroke="none">{width} mm width</text>
              <text x="200" y="78" textAnchor="middle" fontSize="11" stroke="none">{height} mm height × {fixedDepth} mm depth</text>
            </g>
          </svg>
        ) : (
          <svg className="panel-orthographic" viewBox="0 0 400 260" role="img" aria-label={`Bottom view with PH and N inputs and ${switchCount} screw terminals, L1 through L${switchCount}`}>
            <rect x={left} y={top} width={drawingWidth} height={drawingHeight} rx="8" fill="#101010" stroke="#3e3e3e" />
            <svg x={200 - minWidth * scale * 0.45} y={130 - minHeight * scale * 0.46}
              width={minWidth * scale * 0.9} height={minHeight * scale * 0.92} viewBox="0 0 320 108" preserveAspectRatio="none">
              <rect x="1" y="1" width="318" height="106" rx="3" fill="#1b1b1b" stroke="#444444" strokeWidth="2" />
              <rect x="19" y="12" width="282" height="83" rx="2" fill="#272727" stroke="#535353" />
              <path d="M22 92H298M22 92V15" fill="none" stroke="#151515" />
              {[
                { x: 45, labels: ['PH', 'N'] },
                { x: 104, labels: outputLabels },
              ].map(({ x, labels }) => (
                <g key={x} transform={`translate(${x} 0) scale(${Math.min(1, 192 / (labels.length * 21 + 4))} 1)`}>
                  <rect x="-2" y="31" width={labels.length * 21 + 4} height="33" rx="2" fill="#101210" stroke="#545754" />
                  {labels.map((label, index) => (
                    <g key={label} transform={'translate(' + index * 21 + ' 0)'}>
                      <text x="10.5" y="27" fill="#fff" fontSize="8" fontWeight="700" textAnchor="middle">{label}</text>
                      <rect x="1" y="34" width="19" height="27" rx="1.5" fill="#417c3d" stroke="#73a46d" strokeWidth="0.6" />
                      <circle cx="10.5" cy="42" r="5" fill="#b7bec4" stroke="#535b60" />
                      <path d="M7.5 44.5l6-5" stroke="#32383d" strokeWidth="1.5" />
                      <rect x="6.5" y="51" width="8" height="6" rx="1" fill="#111710" stroke="#67965e" />
                    </g>
                  ))}
                </g>
              ))}
            </svg>
          </svg>
        )}
        <div className="panel-view-buttons" role="group" aria-label="Touch panel view">
          {PANEL_VIEWS.map((option) => (
            <button key={option} type="button" aria-label={option} title={option} aria-pressed={view === option} onClick={() => setView(option)}>
              <svg viewBox="0 0 100 58" aria-hidden="true">
                {option === 'Front View' ? (
                  <>
                    <rect x="6" y="10" width="88" height="38" rx="2" fill="#202228" stroke="#69717d" />
                    {[20, 40, 60, 80].map((x, index) => (
                      <g key={x} fill="#fff">
                        <path d={getPanelIconPath(index + 1)} transform={'translate(' + (x - 4) + ' 15) scale(0.34)'} />
                        <path d={getPanelIconPath(index + 5)} transform={'translate(' + (x - 4) + ' 33) scale(0.34)'} />
                      </g>
                    ))}
                  </>
                ) : option === 'Top View' ? (
                  <path d="M6 21h88v17H6zM9 25h82" fill="#202228" stroke="#69717d" />
                ) : option === 'Left View' ? (
                  <path d="M19 20h60l7 7v13H26l-7-7zM27 27h59m-48 5h8m9 0h17" fill="#202228" stroke="#69717d" />
                ) : (
                  <path d="M6 10h88v38H6zM12 15h76v28H12zM20 20h12v6H20zM46 20h30v6H46z" fill="#202228" stroke="#69717d" />
                )}
              </svg>
            </button>
          ))}
        </div>
        <button className="panel-open-3d" type="button" aria-label="Open 3D view" title="Open 3D view" onClick={() => {
            setExplodedFactor(0);
            setCameraPreset('isometric');
            setView('3D');
        }}>3D</button>
        {showcaseControls}
      </main>
    );
  }

  return (
    <main className={`relative flex h-full flex-col gap-2 p-1 font-sans ${
      bottomDock ? 'modular-showcase' + (hasAccessory ? ' has-accessory' : '') : controlsCollapsed ? '' : 'min-[700px]:grid min-[700px]:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] min-[700px]:grid-rows-[minmax(0,1fr)] min-[700px]:gap-4'
    }`}>
      <div className={bottomDock ? 'modular-preview min-h-0 flex-1' : 'min-h-0 min-w-0 flex-1'}>
        <div className="relative h-full min-h-0 min-w-0">
          <Switch3DScene
            key={switchCount}
            gangs={visibleGangs}
            onToggleGang={toggleGang}
            finish={finish}
            explodedFactor={explodedFactor}
            cameraPreset={bottomDock && explodedFactor === 0 ? 'front' : cameraPreset}
            soundEnabled={soundEnabled}
            transparentBackdrop
            iconsOnly
            expandedView={bottomDock || controlsCollapsed}
            faceplateArtwork={canUseArtwork ? artwork?.image : undefined}
            faceplateOverlay={faceplateOverlay}
            resetVersion={resetVersion}
            zoom={bottomDock ? DEFAULT_SHOWCASE_ZOOM / 100 : undefined}
            lockRotation={bottomDock && hasAccessory}
            assemblyScale={bottomDock ? [minWidth / 235, minHeight / (235 * 2.36 / 4.56), fixedDepth / 25] : undefined}
            faceplateScale={bottomDock ? [width / minWidth, height / minHeight] : undefined}
            closedHousing={bottomDock}
          />
          {bottomDock && <button className="panel-return-to-2d" type="button" onClick={() => {
            setPhonePickedUp(false);
            setRemotePickedUp(false);
            setShowLayerSeparation(false);
            setView('Front View');
          }}>Back to 2D</button>}
        </div>
      </div>
      {bottomDock && hasAccessory && (
        <div className="showcase-accessories" data-both={phonePickedUp && remotePickedUp}>
          {phonePickedUp && (
            <div className="modular-app-preview">
              <div className="modular-android-phone">
                <div className="modular-app-screen">
                  <img src={appPreview} alt="" width="417" height="872" />
                  <span className="app-preview-location app-preview-location-nav" aria-hidden="true">Living Area</span>
                  <span className="app-preview-location app-preview-location-title">Living Area</span>
                  <span className="app-preview-module-label">TP{switchCount}</span>
                  <div className="app-preview-switches" data-count={switchCount} role="group" aria-label={`${switchCount}-switch touch panel in the mobile app`}>
                    {visibleGangs.map(({ id, name, isOn }) => (
                      <button key={id} className="app-preview-switch" type="button"
                        aria-pressed={isOn} onClick={() => toggleGang(id)}>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d={getPanelIconPath(id)} fill="currentColor" fillRule="evenodd" />
                        </svg>
                        <span className="app-preview-switch-label">{name}</span>
                      </button>
                    ))}
                  </div>
                  <button className="app-preview-all-off" type="button"
                    onClick={() => setGangs((current) => current.map((gang) => gang.isOn ? toggleGangState([gang], gang.id)[0] : gang))}>
                    All off
                  </button>
                  <span className="app-preview-count" aria-live="polite">{activeCount} / {switchCount} ON</span>
                </div>
              </div>
            </div>
          )}
          {remotePickedUp && (
          <div className="modular-app-preview">
            <div className="showcase-ir-remote" role="group" aria-label="IR remote switches">
              <strong>IR Remote</strong>
              <div className="showcase-ir-buttons">
                {visibleGangs.map(({ id, name, isOn }) => (
                  <button key={id} type="button" aria-label={name} title={name} aria-pressed={isOn} onClick={() => toggleGang(id)}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={getPanelIconPath(id)} fill="currentColor" fillRule="evenodd" /></svg>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
        </div>
      )}
      {bottomDock && (
        <div className="showcase-demo-dock">
          <svg className="showcase-wiring" viewBox="0 0 640 100" role="img"
            aria-label="Simulated wiring with red output leads from the touch panel to each load and individual black return leads">
            <rect x="196" y="3" width="248" height="16" rx="4" fill="#252730" />
            <text x="320" y="14" textAnchor="middle" fill="#fff" fontSize="9">Touch panel outputs</text>
            {visibleGangs.map(({ id, isOn }, index) => {
              const loadX = (index + 0.5) * 640 / visibleGangs.length;
              const outputX = 208 + index * 212 / Math.max(1, visibleGangs.length - 1);
              const routeY = 28 + Math.abs(index - (visibleGangs.length - 1) / 2) * 5;
              return (
                <g key={id}>
                  <path d={'M' + outputX + ' 19 V' + routeY + ' H' + loadX + ' V58'} fill="none"
                    stroke={isOn ? '#ed252c' : '#a83136'} strokeWidth={isOn ? 3 : 2} strokeLinejoin="round" />
                  <path d={'M' + loadX + ' 80V94'} stroke="#181b20" strokeWidth="2" />
                  <circle cx={loadX} cy="94" r="2.5" fill="#181b20" />
                  <circle cx={loadX} cy="69" r="11" fill={isOn ? '#ffe4a2' : '#f3f4f6'} stroke={isOn ? '#a76514' : '#777f8b'} />
                  <path d={getPanelIconPath(id)} fill={isOn ? '#704508' : '#3e4654'} fillRule="evenodd"
                    transform={'translate(' + (loadX - 7) + ' 62) scale(0.5833)'} />
                </g>
              );
            })}
          </svg>
          <div className="showcase-pickup" role="group" aria-label="Showcase controls">
          <button type="button" aria-pressed={phonePickedUp} onClick={() => setPhonePickedUp((pickedUp) => !pickedUp)}>
            {phonePickedUp ? 'Put down phone' : 'Pick up phone'}
          </button>
          <button type="button" aria-pressed={remotePickedUp} onClick={() => setRemotePickedUp((pickedUp) => !pickedUp)}>
            {remotePickedUp ? 'Put down IR remote' : 'Pick up IR remote'}
          </button>
          </div>
          <span className="sr-only" role="status">{activeCount} of {switchCount} loads on</span>
        </div>
      )}
      {showcaseControls}
      {!previewOnly && !bottomDock && <div className={bottomDock
        ? 'bottom-control-dock'
        : controlsCollapsed
        ? 'absolute top-1 right-1 z-40'
        : 'min-w-0 self-center min-[700px]:max-h-full min-[700px]:overflow-y-auto'}>
        <ControlDock3D
          embedded
          modulars={bottomDock ? (
            <div className="module-dimensions">
              <div className="modular-options" role="group" aria-label="Module size">
                {([...Object.keys(MODULE_DIMENSIONS), 'Custom'] as Module[]).map((size) => (
                  <button key={size} type="button" aria-pressed={moduleSize === size} onClick={() => {
                    if (size === moduleSize) return;
                    setModuleSize(size);
                    setDimensionError('');
                    if (size === 'Custom') {
                      setCustomDimensions([String(minWidth), String(minHeight)]);
                      setAppliedDimensions(MODULE_DIMENSIONS[minimumModule]);
                    } else {
                      setMinimumModule(size);
                    }
                  }}>
                    {size}
                  </button>
                ))}
              </div>
              {moduleSize === 'Custom' && (
                <form className="module-custom" noValidate onSubmit={(event) => {
                  event.preventDefault();
                  const [w, h] = customDimensions.map(Number);
                  if (!Number.isFinite(w) || !Number.isFinite(h) || w < minWidth || h < minHeight) {
                    setDimensionError(`${minimumModule} requires at least ${minWidth} mm width and ${minHeight} mm height. Depth is fixed at ${fixedDepth} mm.`);
                    return;
                  }
                  setDimensionError('');
                  setAppliedDimensions([w, h, fixedDepth]);
                }}>
                  {['Width', 'Height'].map((label, index) => (
                    <label key={label}>{label}
                      <input type="number" min={index === 0 ? minWidth : minHeight} step="any" required value={customDimensions[index]}
                        onChange={(event) => setCustomDimensions((current) => current.map((value, i) => i === index ? event.target.value : value))} />
                    </label>
                  ))}
                  <span>Depth {fixedDepth} mm</span>
                  <button type="submit">Apply</button>
                  {dimensionError && <p className="module-dimension-error" role="alert">{dimensionError}</p>}
                </form>
              )}
              <output aria-label="Panel dimensions in millimeters">{moduleSize === '2M' ? '~' : ''}{dimensions.join(' × ')} mm</output>
            </div>
          ) : undefined}
          collapsed={controlsCollapsed}
          onCollapsedChange={setControlsCollapsed}
          finish={finish}
          onFinishChange={setFinish}
          explodedFactor={explodedFactor}
          onExplodedChange={setExplodedFactor}
          cameraPreset={cameraPreset}
          onCameraPresetChange={setCameraPreset}
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((enabled) => !enabled)}
          onResetView={() => {
            setExplodedFactor(0);
            setCameraPreset('isometric');
            setResetVersion((version) => version + 1);
          }}
        >
          <div className={canUseArtwork ? 'mt-3 flex flex-wrap items-center gap-2 border-t border-slate-800 pt-3 text-xs' : 'hidden'}>
            <label className="cursor-pointer rounded-lg border border-slate-700 px-3 py-1.5 font-semibold hover:bg-slate-800">
              Choose Faceplate Image
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(event) => {
                  const file = event.currentTarget.files?.[0];
                  if (file) void selectArtwork(file);
                  event.currentTarget.value = '';
                }}
              />
            </label>
            {artwork && (
              <label className="flex items-center gap-2">
                Overlay
                <select
                  className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5"
                  value={faceplateOverlay}
                  onChange={(event) => setFaceplateOverlay(event.currentTarget.value as FaceplateOverlay)}
                >
                  <option value="none">None</option>
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="black">Black</option>
                </select>
              </label>
            )}
            {artwork && (
              <button
                type="button"
                className="rounded-lg px-2 py-1.5 text-slate-300 hover:bg-slate-800"
                onClick={() => {
                  artworkSelection.current++;
                  setArtwork(null);
                  setFaceplateOverlay('dark');
                  setArtworkError('');
                }}
              >
                Remove Image
              </button>
            )}
            <span role="status" className="min-w-0 truncate text-slate-300">{artworkError || artwork?.name}</span>
          </div>
        </ControlDock3D>
      </div>}
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<SmartGangPanel />);
