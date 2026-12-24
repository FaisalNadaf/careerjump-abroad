import { useEffect, useRef, useState } from "react";
import { asset } from "../config";
import { useDecorativeVideoAllowed } from "../hooks/useMediaQuery";
import { cx } from "../lib/cx";
import { Button } from "./Button";
import { useWaitlist } from "./waitlist/WaitlistContext";
import "./Hero.css";

/* Keep in sync with the <link rel="preload"> tags in index.html. */
const MOBILE_MEDIA = "(max-width: 767px) and (orientation: portrait)";
const POSTER_DESKTOP = asset("media/hero/hero-poster");
const POSTER_MOBILE = asset("media/hero/hero-poster-mobile");

export function Hero() {
	const { open } = useWaitlist();
	const videoWanted = useDecorativeVideoAllowed();
	// The poster is the first view; the video downloads only after the page has loaded.
	const [pageLoaded, setPageLoaded] = useState(false);
	const allowVideo = videoWanted && pageLoaded;
	const frameRef = useRef<HTMLDivElement>(null);
	const videoRef = useRef<HTMLVideoElement>(null);
	const [playing, setPlaying] = useState(false);

	useEffect(() => {
		const onLoad = () => setPageLoaded(true);
		if (document.readyState === "complete") onLoad();
		else window.addEventListener("load", onLoad, { once: true });
		return () => window.removeEventListener("load", onLoad);
	}, []);

	// Play only while the hero is on screen (saves CPU/battery once scrolled past).
	useEffect(() => {
		const video = videoRef.current;
		const frame = frameRef.current;
		if (!video || !frame) return;
		if (!allowVideo) {
			video.pause();
			return;
		}
		video.muted = true;
		const io = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) video.play().catch(() => undefined);
				else video.pause();
			},
			{ threshold: 0.05 },
		);
		io.observe(frame);
		return () => io.disconnect();
	}, [allowVideo]);

	return (
		<section className="hero" id="top" aria-labelledby="hero-title">
			<div className="hero__frame" ref={frameRef}>
				<div className="hero__media" aria-hidden="true">
					<picture>
						<source media={MOBILE_MEDIA} srcSet={`${POSTER_MOBILE}.avif`} type="image/avif" />
						<source media={MOBILE_MEDIA} srcSet={`${POSTER_MOBILE}.webp`} type="image/webp" />
						<source srcSet={`${POSTER_DESKTOP}.avif`} type="image/avif" />
						<img
							className="hero__poster"
							src={`${POSTER_DESKTOP}.webp`}
							alt=""
							width={1500}
							height={800}
							fetchPriority="high"
						/>
					</picture>
					{/* No `poster` here: the picture above shows until the video plays, and a poster would
					    make phones download the desktop picture as well. */}
					<video
						ref={videoRef}
						className={cx("hero__video", playing && "is-playing")}
						autoPlay={allowVideo}
						muted
						loop
						playsInline
						preload={allowVideo ? "auto" : "none"}
						disablePictureInPicture
						tabIndex={-1}
						onPlaying={() => setPlaying(true)}>
						<source src={asset("media/hero/hero-mobile.mp4")} type="video/mp4" media={MOBILE_MEDIA} />
						<source src={asset("media/hero/hero-desktop.mp4")} type="video/mp4" />
					</video>
					<div className="hero__shade" />
				</div>

				<div className="hero__content">
					<p className="hero__kicker" data-enter>
						Founding waitlist now open
					</p>
					<h1 id="hero-title" className="hero__title">
						<span className="hero__line">
							<span>International executive education,</span>
						</span>{" "}
						<span className="hero__line">
							<span>built for professionals who can’t step away from their careers.</span>
						</span>
					</h1>
					<div className="hero__aside" data-enter>
						<p className="hero__desc">
							We are establishing partnerships with international universities to bring live online
							executive programmes to working professionals.
						</p>
						<div className="hero__actions">
							<Button size="lg" variant="light" onClick={() => open()}>
								Join the waitlist
							</Button>
							<a className="hero__partner" href={asset("for-universities/")}>
								University partners: work with us
							</a>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
