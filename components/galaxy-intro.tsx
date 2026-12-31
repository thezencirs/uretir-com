"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, X } from "lucide-react";
import { galaxyPlanets } from "./galaxy/galaxy-data";
import type { GalaxyScene, PlanetScreen } from "./galaxy/galaxy-scene";
import "./galaxy/galaxy-intro.css";

const WHEEL_RANGE = 1800;

type Mode = "loading" | "webgl" | "fallback";

export function GalaxyIntro() {
  const router = useRouter();
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<GalaxyScene | null>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const hoverCardRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const screensRef = useRef<Record<string, PlanetScreen>>({});
  const targetRef = useRef(0);
  const reducedRef = useRef(false);
  const hoverIdRef = useRef<string | null>(null);
  const openGroupIdRef = useRef<string | null>(null);
  const travelingRef = useRef(false);
  const boundsRef = useRef({ width: 0, height: 0 });

  const [mode, setMode] = useState<Mode>("loading");
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [focusId, setFocusId] = useState<string | null>(null);
  const [openGroupId, setOpenGroupId] = useState<string | null>(null);
  const [traveling, setTraveling] = useState(false);

  const activeHoverId = openGroupId ? null : (hoverId ?? focusId);
  const hoverPlanet = galaxyPlanets.find((planet) => planet.id === activeHoverId) ?? null;
  const openGroup = galaxyPlanets.find((planet) => planet.id === openGroupId) ?? null;

  hoverIdRef.current = activeHoverId;
  openGroupIdRef.current = openGroupId;

  const setProgress = useCallback((next: number) => {
    targetRef.current = next;
    sceneRef.current?.setTarget(next);
  }, []);

  const openPlanetGroup = useCallback(
    (id: string | null) => {
      if (travelingRef.current) return;
      setOpenGroupId(id);
      sceneRef.current?.setFocus(id);
      if (id) {
        const group = galaxyPlanets.find((p) => p.id === id);
        if (group) {
          for (const tool of group.tools) {
            const baseHref = tool.href.split("#")[0];
            if (baseHref) router.prefetch(baseHref);
          }
        }
      }
    },
    [router]
  );

  const travelToTool = useCallback(
    (planetId: string, href: string) => {
      if (travelingRef.current) return;
      travelingRef.current = true;
      setTraveling(true);
      const go = () => router.push(href);
      const scene = sceneRef.current;
      if (!scene || reducedRef.current) {
        go();
        return;
      }
      scene.travelTo(planetId, go);
    },
    [router]
  );

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    let cancelled = false;
    let cleanup = () => {};

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    reducedRef.current = reduced;
    const small = window.innerWidth < 760;
    const lowCore = (navigator.hardwareConcurrency || 8) <= 4;
    targetRef.current = 0;

    const updateBounds = () => {
      const rect = root.getBoundingClientRect();
      boundsRef.current = { width: rect.width, height: rect.height };
    };
    updateBounds();

    function updateFrame(info: { progress: number; planets: PlanetScreen[] }) {
      if (root!.dataset.stage !== "orbit") root!.dataset.stage = "orbit";
      if (fillRef.current) {
        const cycle = ((info.progress % 1) + 1) % 1;
        fillRef.current.style.transform = `scaleY(${cycle.toFixed(4)})`;
      }
      const bounds = boundsRef.current;
      for (const planet of info.planets) {
        screensRef.current[planet.id] = planet;
        const el = labelRefs.current[planet.id];
        if (!el) continue;
        el.style.transform = `translate3d(${planet.x.toFixed(1)}px, ${planet.y.toFixed(1)}px, 0)`;
        el.style.setProperty("--r", `${planet.r.toFixed(1)}px`);
        const show = planet.show ? "1" : "0";
        if (el.dataset.show !== show) {
          el.dataset.show = show;
          el.tabIndex = planet.show ? 0 : -1;
        }
      }
      const card = hoverCardRef.current;
      const active = hoverIdRef.current ? screensRef.current[hoverIdRef.current] : null;
      if (card && active && !openGroupIdRef.current) {
        const cardWidth = 260;
        const cardHeight = 114;
        const rightSpace = bounds.width - (active.x + active.r + 24);
        const cx =
          rightSpace >= cardWidth + 16
            ? active.x + active.r + 20
            : Math.max(16, active.x - active.r - cardWidth - 20);
        const cy = Math.min(bounds.height - cardHeight - 24, Math.max(84, active.y - cardHeight * 0.5));
        card.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      }
    }

    const startTimer = window.setTimeout(() => {
      if (cancelled) return;
      (async () => {
        try {
          const mod = await import("./galaxy/galaxy-scene");
          if (cancelled) return;
          const scene = mod.createGalaxyScene({
            canvas,
            planets: galaxyPlanets,
            quality: small || lowCore ? "low" : "high",
            reducedMotion: reduced,
            onFrame: updateFrame,
            onHover: (id) => {
              setHoverId(id);
            },
          });
          sceneRef.current = scene;
          scene.snapTo(0);
          setMode("webgl");

          const resizeObserver = new ResizeObserver(() => {
            updateBounds();
            scene.resize();
          });
          resizeObserver.observe(root);

        let visible = true;
        const syncActive = () => scene.setActive(visible && !document.hidden);
        const intersection = new IntersectionObserver(
          ([entry]) => {
            visible = entry.isIntersecting;
            syncActive();
          },
          { threshold: 0.02 }
        );
        intersection.observe(root);
        document.addEventListener("visibilitychange", syncActive);

        const insideDrawer = (node: EventTarget | null) =>
          node instanceof HTMLElement && Boolean(node.closest(".galaxy-drawer"));

        const interactive = (node: EventTarget | null) =>
          node instanceof HTMLElement && Boolean(node.closest("a,button,input,textarea,select,[contenteditable='true']"));

        const onWheel = (event: WheelEvent) => {
          if (event.ctrlKey || insideDrawer(event.target)) return;
          event.preventDefault();
          const rawDelta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
          const delta = event.deltaMode === 1 ? rawDelta * 16 : rawDelta;
          if (delta === 0) return;
          if (openGroupIdRef.current) {
            setOpenGroupId(null);
            scene.setFocus(null);
          }
          setProgress(targetRef.current + delta / WHEEL_RANGE);
        };

        const onKey = (event: KeyboardEvent) => {
          if (event.key === "Escape" && openGroupIdRef.current) {
            event.preventDefault();
            setOpenGroupId(null);
            scene.setFocus(null);
            return;
          }
          if (event.altKey || event.ctrlKey || event.metaKey || interactive(event.target)) return;
          const down =
            event.key === "ArrowDown" || event.key === "ArrowRight"
              ? 0.08
              : event.key === "PageDown" || event.key === " "
                ? 0.25
                : 0;
          const up =
            event.key === "ArrowUp" || event.key === "ArrowLeft" ? 0.08 : event.key === "PageUp" ? 0.25 : 0;
          if (down) {
            event.preventDefault();
            setProgress(targetRef.current + down);
          } else if (up) {
            event.preventDefault();
            setProgress(targetRef.current - up);
          }
        };

        let touchY = 0;
        let touchX = 0;
        let touchActive = false;
        const onTouchStart = (event: TouchEvent) => {
          if (event.touches.length !== 1 || insideDrawer(event.target)) return;
          touchY = event.touches[0].clientY;
          touchX = event.touches[0].clientX;
          touchActive = true;
        };
        const onTouchMove = (event: TouchEvent) => {
          if (!touchActive || event.touches.length !== 1 || insideDrawer(event.target)) return;
          const y = event.touches[0].clientY;
          const x = event.touches[0].clientX;
          const dy = touchY - y;
          const dx = touchX - x;
          touchY = y;
          touchX = x;
          const delta = Math.abs(dy) >= Math.abs(dx) ? dy : dx;
          if (delta === 0) return;
          event.preventDefault();
          if (openGroupIdRef.current && Math.abs(delta) > 8) {
            setOpenGroupId(null);
            scene.setFocus(null);
          }
          setProgress(targetRef.current + delta / (WHEEL_RANGE * 0.55));
        };
        const onTouchEnd = () => {
          touchActive = false;
        };

        const onScroll = () => {
          if (window.scrollY > 0) window.scrollTo(0, 0);
        };

        window.addEventListener("wheel", onWheel, { passive: false });
        window.addEventListener("keydown", onKey, { passive: false });
        window.addEventListener("scroll", onScroll, { passive: true });
        root.addEventListener("touchstart", onTouchStart, { passive: true });
        root.addEventListener("touchmove", onTouchMove, { passive: false });
        root.addEventListener("touchend", onTouchEnd, { passive: true });

        cleanup = () => {
          window.removeEventListener("wheel", onWheel);
          window.removeEventListener("keydown", onKey);
          window.removeEventListener("scroll", onScroll);
          root.removeEventListener("touchstart", onTouchStart);
          root.removeEventListener("touchmove", onTouchMove);
          root.removeEventListener("touchend", onTouchEnd);
          document.removeEventListener("visibilitychange", syncActive);
          resizeObserver.disconnect();
          intersection.disconnect();
          scene.dispose();
          sceneRef.current = null;
        };
      } catch {
        if (cancelled) return;
        targetRef.current = 1;
        root.dataset.stage = "orbit";
        setMode("fallback");
      }
      })();
    }, small ? 220 : 100);

    return () => {
      cancelled = true;
      window.clearTimeout(startTimer);
      cleanup();
    };
  }, [router, setProgress]);

  function pointerToScene(event: React.PointerEvent<HTMLElement>, inside: boolean) {
    const scene = sceneRef.current;
    const canvas = canvasRef.current;
    if (!scene || !canvas) return;
    const rect = canvas.getBoundingClientRect();
    scene.setPointer(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -(((event.clientY - rect.top) / rect.height) * 2 - 1),
      inside
    );
  }

  function handleCanvasPointerUp(event: React.PointerEvent<HTMLElement>) {
    const scene = sceneRef.current;
    if (!scene || traveling) return;
    pointerToScene(event, true);
    const mouse = event.pointerType === "mouse";
    window.setTimeout(() => {
      const id = scene.pickAt();
      if (!id) {
        if (openGroupIdRef.current) openPlanetGroup(null);
        return;
      }
      openPlanetGroup(id);
    }, mouse ? 0 : 48);
  }

  function handleToolLinkClick(event: ReactMouseEvent<HTMLAnchorElement>, planetId: string, href: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    travelToTool(planetId, href);
  }

  return (
    <section
      ref={rootRef}
      className="galaxy-intro"
      data-mode={mode}
      data-stage="orbit"
      data-hover={hoverId ? "1" : "0"}
      data-group-open={openGroup ? "1" : "0"}
      data-traveling={traveling ? "1" : "0"}
      aria-label="Üretir evreni: gruplanmış yapay zekâ gezegenleri"
    >
      <canvas
        ref={canvasRef}
        className="galaxy-intro__canvas"
        aria-hidden="true"
        onPointerMove={(event) => pointerToScene(event, true)}
        onPointerLeave={(event) => {
          pointerToScene(event, false);
          setHoverId(null);
        }}
        onPointerUp={handleCanvasPointerUp}
      />
      <div className="galaxy-intro__vignette" aria-hidden="true" />
      <div className="galaxy-rail" aria-hidden="true">
        <span ref={fillRef} />
      </div>

      {/* 5 Gruplanmış Gezegen Etiketi */}
      <nav className="galaxy-labels" aria-label="Üretir gezegen grupları">
        {galaxyPlanets.map((planet) => (
          <button
            key={planet.id}
            type="button"
            ref={(node) => {
              labelRefs.current[planet.id] = node;
            }}
            className="galaxy-label"
            data-show={mode === "fallback" ? "1" : "0"}
            tabIndex={mode === "fallback" ? 0 : -1}
            data-active={activeHoverId === planet.id || openGroupId === planet.id ? "1" : "0"}
            onClick={() => openPlanetGroup(planet.id)}
            onPointerEnter={() => {
              sceneRef.current?.setHover(planet.id);
              setFocusId(planet.id);
            }}
            onPointerLeave={() => {
              sceneRef.current?.setHover(null);
              setFocusId(null);
            }}
            onFocus={() => {
              sceneRef.current?.setHover(planet.id);
              setFocusId(planet.id);
            }}
            onBlur={() => {
              sceneRef.current?.setHover(null);
              setFocusId(null);
            }}
          >
            <span className="galaxy-label__ring" aria-hidden="true" />
            <span className="galaxy-label__text">
              <strong>{planet.title}</strong>
              <small>{planet.tagline}</small>
            </span>
          </button>
        ))}
      </nav>

      {/* Masaüstü Hover Mini Önizleme */}
      <div
        ref={hoverCardRef}
        className="galaxy-hover-pill"
        data-open={hoverPlanet && !openGroup ? "1" : "0"}
        aria-live="polite"
      >
        {hoverPlanet && (
          <>
            <div className="galaxy-hover-pill__head">
              <strong>{hoverPlanet.title}</strong>
              <span>{hoverPlanet.tagline}</span>
            </div>
            <div className="galaxy-hover-pill__chips">
              {hoverPlanet.tools.map((tool) => (
                <i key={tool.id}>{tool.name}</i>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Tıklanınca Açılan Grup AI Araçları Paneli */}
      {openGroup && (
        <>
          <div
            className="galaxy-drawer-backdrop"
            aria-hidden="true"
            onClick={() => openPlanetGroup(null)}
          />
          <aside
            className="galaxy-drawer"
            role="dialog"
            aria-modal="false"
            aria-label={`${openGroup.title} yapay zekâ araçları`}
          >
            <div className="galaxy-drawer__head">
              <div>
                <p className="galaxy-drawer__eyebrow">{openGroup.tagline}</p>
                <h2>{openGroup.title}</h2>
                <p className="galaxy-drawer__desc">{openGroup.description}</p>
              </div>
              <button
                type="button"
                className="galaxy-drawer__close"
                aria-label="Grubu kapat"
                onClick={() => openPlanetGroup(null)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="galaxy-drawer__list">
              {openGroup.tools.map((tool) => (
                <Link
                  key={tool.id}
                  href={tool.href}
                  className="galaxy-tool-card"
                  onClick={(event) => handleToolLinkClick(event, openGroup.id, tool.href)}
                >
                  <span
                    className="galaxy-tool-card__dot"
                    style={{ backgroundColor: tool.accent, color: tool.accent }}
                    aria-hidden="true"
                  />
                  <div className="galaxy-tool-card__body">
                    <div className="galaxy-tool-card__title">
                      <strong>{tool.name}</strong>
                      {tool.badge && <span className="galaxy-tool-card__badge">{tool.badge}</span>}
                    </div>
                    <p>{tool.description}</p>
                  </div>
                  <ArrowUpRight size={16} className="galaxy-tool-card__arrow" aria-hidden="true" />
                </Link>
              ))}
            </div>

            <div className="galaxy-drawer__tabs" aria-label="Diğer gezegen grupları">
              {galaxyPlanets.map((planet) => (
                <button
                  key={planet.id}
                  type="button"
                  className="galaxy-drawer__tab"
                  data-active={planet.id === openGroup.id ? "1" : "0"}
                  onClick={() => openPlanetGroup(planet.id)}
                >
                  {planet.title}
                </button>
              ))}
            </div>
          </aside>
        </>
      )}
    </section>
  );
}
