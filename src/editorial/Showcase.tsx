import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { SiteLocale } from '../shared/site-types';
import type { EditorialCopy } from './copy';
import { demoCopy } from './copy';
import clientSource from '../client-demo/client-source.json';
import { DemoMessage, readDemoMessage } from '../live-demo/constants';
import { Icon } from './icons';
import { SectionHead } from './SectionHead';
import { trackOutboundCta } from '../shared/analytics';

gsap.registerPlugin(ScrollTrigger);

export function Showcase({ copy, locale }: { copy: EditorialCopy; locale: SiteLocale }) {
  const text = demoCopy(locale);
  const sectionRef = useRef<HTMLElement>(null);
  const frameMotionRef = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [ready, setReady] = useState(false);
  const [booting, setBooting] = useState(false);
  const [failed, setFailed] = useState(false);
  const [slow, setSlow] = useState(false);
  const [warning, setWarning] = useState(false);
  const [revision, setRevision] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  function send(type: string) {
    frame.current?.contentWindow?.postMessage({ type }, window.location.origin);
  }

  function toggleFullscreen() {
    if (!isFullscreen) {
      trackOutboundCta('live_demo', locale);
      if (windowRef.current?.requestFullscreen && document.fullscreenEnabled) {
        windowRef.current.requestFullscreen().catch(() => {
          setIsFullscreen(true);
        });
      } else {
        setIsFullscreen(true);
      }
    } else {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  }

  useEffect(() => {
    const motionEl = frameMotionRef.current;
    const sectionEl = sectionRef.current;
    if (!motionEl || !sectionEl || isFullscreen) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        motionEl,
        { scale: 0.94, y: 32 },
        {
          scale: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: motionEl,
            start: 'top 95%',
            end: 'top 46%',
            scrub: 0.25,
            invalidateOnRefresh: true,
          },
        },
      );
    }, sectionEl);

    const onMotionChange = () => {
      if (reducedMotion.matches) ctx.revert();
    };
    reducedMotion.addEventListener('change', onMotionChange);

    return () => {
      reducedMotion.removeEventListener('change', onMotionChange);
      ctx.revert();
    };
  }, [isFullscreen]);

  useEffect(() => {
    function handleFullscreenChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  useEffect(() => {
    if (!isFullscreen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
        setIsFullscreen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isFullscreen]);

  useEffect(() => {
    function receive(event: MessageEvent<unknown>) {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow)
        return;
      const message = readDemoMessage(event.data);
      if (message?.type === DemoMessage.Booting) {
        setBooting(true);
        setReady(false);
        setFailed(false);
        setSlow(false);
        setWarning(false);
      } else if (message?.type === DemoMessage.Ready) {
        setReady(true);
        setFailed(false);
        setSlow(false);
        setWarning(false);
      } else if (message?.type === DemoMessage.Error) {
        setFailed(true);
      } else if (message?.type === DemoMessage.Warning) {
        setWarning(true);
      }
    }
    window.addEventListener('message', receive);
    return () => window.removeEventListener('message', receive);
  }, []);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      entries => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        setStarted(true);
        observer.disconnect();
      },
      { threshold: 0.15 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started || ready || failed) return;
    const timeout = window.setTimeout(() => setSlow(true), 20000);
    return () => window.clearTimeout(timeout);
  }, [started, ready, failed, revision]);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      const containerWidth = entry.contentRect.width;
      const containerHeight = entry.contentRect.height;
      const isMobile = window.innerWidth < 768 || containerWidth < 640;

      if (isFullscreen) {
        const stageWidth = containerWidth || window.innerWidth;
        const stageHeight = containerHeight || window.innerHeight - 56;
        const scaleX = stageWidth / 1280;
        const scaleY = stageHeight / 800;
        const fitScale = Math.min(scaleX, scaleY);
        const scale = fitScale >= 1 ? 1 : Math.max(0.5, fitScale);
        const canvasWidth = stageWidth > 1280 * scale ? stageWidth : 1280 * scale;
        const canvasHeight = stageHeight > 800 * scale ? stageHeight : 800 * scale;
        element.style.setProperty('--demo-canvas-width', `${Math.round(canvasWidth)}px`);
        element.style.setProperty('--demo-scale', String(scale));
        element.style.setProperty('--demo-height', `${Math.round(canvasHeight)}px`);
        element.style.setProperty('--demo-frame-height', '800px');
      } else if (isMobile) {
        const mobileHeight = Math.min(520, Math.max(400, Math.round(window.innerHeight * 0.58)));
        element.style.setProperty('--demo-canvas-width', '1280px');
        element.style.setProperty('--demo-scale', '1');
        element.style.setProperty('--demo-height', `${mobileHeight}px`);
        element.style.setProperty('--demo-frame-height', `${mobileHeight}px`);
      } else if (containerWidth >= 1280) {
        element.style.setProperty('--demo-canvas-width', '1280px');
        element.style.setProperty('--demo-scale', '1');
        element.style.setProperty('--demo-height', '800px');
        element.style.setProperty('--demo-frame-height', '800px');
      } else {
        const scale = containerWidth / 1280;
        const height = Math.round(containerWidth * 0.625);
        element.style.setProperty('--demo-canvas-width', `${Math.round(containerWidth)}px`);
        element.style.setProperty('--demo-scale', String(scale));
        element.style.setProperty('--demo-height', `${height}px`);
        element.style.setProperty('--demo-frame-height', '800px');
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [isFullscreen]);

  function retry() {
    setReady(false);
    setBooting(false);
    setFailed(false);
    setSlow(false);
    setWarning(false);
    setRevision(value => value + 1);
  }

  return (
    <section
      ref={sectionRef}
      id="workbench"
      aria-labelledby="workbench-title"
      className="bg-ground py-28 md:py-40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 xl:max-w-[1344px]">
        <SectionHead
          id="workbench-title"
          align="center"
          overline={copy.showcaseOverline}
          title={copy.showcaseTitle}
          lead={copy.showcaseLead}
        />

        {/* Cinema perspective unfold container + architectural gallery mat */}
        <div
          ref={frameMotionRef}
          className="mt-12 rounded-[22px] border border-hairline bg-mist/75 p-1.5 will-change-transform sm:p-2 md:mt-16"
        >
          <div
            ref={windowRef}
            className={`demo-window overflow-hidden rounded-[16px] bg-surface shadow-[0_28px_72px_-16px_rgb(11_13_18/0.11),0_4px_16px_rgb(11_13_18/0.04)] ${
              isFullscreen ? 'is-fullscreen' : ''
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-surface px-4 py-2.5 md:px-5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span
                  aria-hidden="true"
                  className={`size-1.5 shrink-0 rounded-full ${
                    ready
                      ? 'bg-positive'
                      : booting
                        ? 'bg-accent'
                        : 'bg-muted/40'
                  }`}
                />
                <h3 className="text-caption font-medium text-ink">{text.title}</h3>
                <span aria-hidden="true" className="select-none text-ink/25">·</span>
                <span className="text-micro text-muted">{text.sample}</span>
              </div>
              <div className="flex items-center gap-1">
                {!failed && (slow || warning) && (
                  <span role="status" className="text-micro text-muted">
                    {slow ? text.slowLoading : text.runtimeIssue}
                  </span>
                )}
                {slow && !failed && (
                  <button type="button" className="demo-control" onClick={retry}>
                    {text.retry}
                  </button>
                )}
                {started && (
                  <button
                    type="button"
                    className="demo-control"
                    onClick={toggleFullscreen}
                    title={isFullscreen ? text.collapse : text.expand}
                    aria-label={isFullscreen ? text.collapse : text.expand}
                  >
                    <Icon name={isFullscreen ? 'minimize' : 'maximize'} size={14} />
                    <span className="hidden sm:inline">
                      {isFullscreen ? text.collapse : text.expand}
                    </span>
                  </button>
                )}
                {started && (
                  <button
                    type="button"
                    className="demo-control"
                    onClick={() => send(DemoMessage.Reset)}
                    disabled={!ready}
                  >
                    {text.reset}
                  </button>
                )}
              </div>
            </div>
            <div ref={stage} className="demo-stage" data-lenis-prevent>
              {started && (
                <>
                  <div className="demo-canvas">
                    <iframe
                      key={`${locale}-${revision}`}
                      ref={frame}
                      src={`/client-demo/index.html?locale=${locale}&v=${clientSource.revision.slice(0, 9)}`}
                      title={text.title}
                      sandbox="allow-scripts allow-same-origin allow-forms"
                      referrerPolicy="no-referrer"
                      className="demo-frame"
                      aria-busy={!ready}
                      onError={() => setFailed(true)}
                    />
                  </div>
                  {((!ready && !booting) || failed) && (
                    <div className="demo-loading" role="status">
                      {failed ? (
                        <p>{text.error}</p>
                      ) : (
                        <>
                          <img
                            className="demo-boot-logo"
                            src="/client-demo/zhiyuan-logo-light-1600.png"
                            alt=""
                          />
                          <p className="sr-only">{text.loading}</p>
                        </>
                      )}
                      {failed && (
                        <button type="button" className="demo-control" onClick={retry}>
                          {text.retry}
                        </button>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-7 w-full max-w-4xl text-center" aria-live="polite">
          <p className="demo-description text-caption leading-6 text-muted">
            {copy.showcaseCards[0].desc}
          </p>
          <p className="mt-2 text-micro text-muted md:hidden">{text.mobile}</p>
        </div>
      </div>
    </section>
  );
}
