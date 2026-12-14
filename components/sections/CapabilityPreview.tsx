"use client";

import { useEffect, useRef, useState } from "react";
import { ResponsiveImage } from "@/components/seo/ResponsiveImage";
import type { InteractiveCapability } from "@/data/interactive-capabilities";
import styles from "./InteractiveCapabilities.module.css";

export function CapabilityPreviewMedia({
  capability,
  playing,
  inline = false,
  onReady,
}: {
  capability: InteractiveCapability;
  playing: boolean;
  inline?: boolean;
  onReady?: () => void;
}) {
  const { media } = capability;
  const video = useRef<HTMLVideoElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [failedImage, setFailedImage] = useState(false);
  const [failedVideo, setFailedVideo] = useState(false);
  const [reduced, setReduced] = useState(true);
  const ready = useRef(onReady);
  ready.current = onReady;
  const useVideo =
    media.type === "video" &&
    playing &&
    visible &&
    !failedVideo &&
    (!reduced || inline) &&
    (!media.hasAudio || inline);
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    const element = host.current;
    if (media.type !== "video" || !element) return;
    const sync = () => {
      const box = element.getBoundingClientRect();
      setVisible(
        !document.hidden &&
          box.width > 0 &&
          box.bottom > 0 &&
          box.top < innerHeight,
      );
    };
    const observer = new IntersectionObserver((entries) =>
      setVisible(
        !document.hidden && entries[entries.length - 1].isIntersecting,
      ),
    );
    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [media.type]);
  useEffect(() => {
    const node = video.current;
    if (!node) return;
    let cancelled = false;
    if (playing && !reduced && media.type === "video" && !media.hasAudio) {
      node.play().catch(() => {
        if (!cancelled && !inline) setFailedVideo(true);
      });
    } else node.pause();
    return () => {
      cancelled = true;
      node.pause();
    };
  }, [playing, reduced, media, visible, inline]);
  return (
    <div
      ref={host}
      className={styles.media}
      data-capability-media={capability.id}
    >
      {failedImage ? (
        <div className={styles.fallback} role={inline ? "status" : undefined}>
          <strong>{capability.title}</strong>
          <span>
            Preview unavailable. Explore this service for the details.
          </span>
        </div>
      ) : (
        <ResponsiveImage
          src={media.type === "video" ? media.poster : media.src}
          {...(media.type === "image" && { srcSet: media.srcSet })}
          width={media.width}
          height={media.height}
          sizes="(min-width: 960px) 440px, (min-width: 760px) 600px, 88vw"
          alt={inline ? media.alt : ""}
          style={{ objectPosition: media.position }}
          onLoad={() => ready.current?.()}
          onError={() => {
            setFailedImage(true);
            ready.current?.();
          }}
        />
      )}
      {media.type === "video" && useVideo && (
        <video
          ref={video}
          src={media.src}
          poster={media.poster}
          muted
          playsInline
          loop={!media.hasAudio}
          controls={inline}
          preload="none"
          aria-label={media.alt}
          style={{ objectPosition: media.position }}
          onLoadedData={() => ready.current?.()}
          onError={() => setFailedVideo(true)}
        >
          {media.captions && (
            <track
              kind="captions"
              src={media.captions.src}
              srcLang={media.captions.language}
              label={media.captions.label}
              default
            />
          )}
        </video>
      )}
    </div>
  );
}

export function FloatingCapabilityPreview({
  capability,
  active,
}: {
  capability: InteractiveCapability;
  active: boolean;
}) {
  const [layers, setLayers] = useState({
    current: capability,
    previous: null as InteractiveCapability | null,
  });
  const [loaded, setLoaded] = useState(false);
  const revision = useRef(capability.id);
  const lastReady = useRef<InteractiveCapability | null>(null);
  useEffect(() => {
    if (revision.current === capability.id) return;
    revision.current = capability.id;
    setLoaded(false);
    setLayers((previous) => ({
      previous: lastReady.current ?? previous.previous,
      current: capability,
    }));
  }, [capability]);
  useEffect(() => {
    if (!loaded || !layers.previous) return;
    const timer = setTimeout(
      () => setLayers((state) => ({ ...state, previous: null })),
      220,
    );
    return () => clearTimeout(timer);
  }, [loaded, layers.previous]);
  return (
    <div
      className={styles.previewCard}
      data-floating-media={layers.current.id}
      data-ready={loaded}
    >
      <div className={styles.mediaStack}>
        {layers.previous && (
          <div className={styles.outgoing} aria-hidden="true">
            <CapabilityPreviewMedia
              key={layers.previous.id}
              capability={layers.previous}
              playing={false}
            />
          </div>
        )}
        <div className={styles.incoming}>
          <CapabilityPreviewMedia
            key={layers.current.id}
            capability={layers.current}
            playing={active}
            onReady={() => {
              if (revision.current === layers.current.id) {
                lastReady.current = layers.current;
                setLoaded(true);
              }
            }}
          />
        </div>
        <div className={styles.previewCopy}>
          <span className={styles.caption}>Illustrative preview</span>
          <p className={styles.previewTitle}>{layers.current.title}</p>
          <p className={styles.previewDescription}>
            {layers.current.description}
          </p>
        </div>
      </div>
    </div>
  );
}
