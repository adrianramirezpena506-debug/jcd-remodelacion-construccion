"use client";

import { Pause, Play } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { useLimitedMotion } from "@/lib/useMotionPreference";

gsap.registerPlugin(ScrollTrigger);

export default function VideoSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const limited = useLimitedMotion();

  useEffect(() => {
    if (limited || !wrapperRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(wrapperRef.current, { scale: 0.94, borderRadius: "48px" }, {
        scale: 1,
        borderRadius: "8px",
        ease: "none",
        scrollTrigger: { trigger: wrapperRef.current, start: "top bottom", end: "center center", scrub: 0.8 },
      });
    }, wrapperRef);
    return () => ctx.revert();
  }, [limited]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause();
        setPlaying(false);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const toggle = async () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      await videoRef.current.play();
      setPlaying(true);
    } else {
      videoRef.current.pause();
      setPlaying(false);
    }
  };

  return (
    <section className="video-section section-space">
      <div ref={wrapperRef} className="video-section__frame">
        <video ref={videoRef} src="/video/jcd-remodelacion-cocina.mp4" poster="/video/jcd-remodelacion-poster.webp" preload="metadata" playsInline controls={playing} onEnded={() => setPlaying(false)} aria-label="Video de una remodelación de cocina publicada por JCD" />
        <div className="video-section__overlay" />
        <div className="video-section__copy"><span>Video publicado por JCD</span><h2>Vea cómo transformamos cada espacio</h2></div>
        {!playing && <button type="button" className="video-play" onClick={toggle} aria-label="Reproducir video"><Play fill="currentColor" aria-hidden="true" /></button>}
        {playing && <button type="button" className="video-pause" onClick={toggle} aria-label="Pausar video"><Pause fill="currentColor" aria-hidden="true" /></button>}
      </div>
    </section>
  );
}
