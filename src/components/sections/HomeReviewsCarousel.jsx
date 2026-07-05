import React, { useEffect, useMemo, useRef, useState } from "react";
import { ButtonLink } from "../common/ButtonLink.jsx";
import { MotionCard, MotionSection, StaggerGrid } from "../motion/MotionPrimitives.jsx";
import { googleReviewUrl, googleReviewsConfig } from "../../data/siteData.js";
import { fetchGoogleReviews } from "../../services/googleReviews.js";

const slideDuration = 980;

function easeInOutCubic(progress) {
  return progress < 0.5 ? 4 * progress * progress * progress : 1 - Math.pow(-2 * progress + 2, 3) / 2;
}

function GoogleIcon() {
  return (
    <svg className="google-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06L5.84 9.9C6.71 7.3 9.14 5.38 12 5.38z"
      />
    </svg>
  );
}

function Stars({ rating = 5 }) {
  const roundedRating = Math.round(rating);

  return (
    <div className="review-stars" aria-label={`${roundedRating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <span key={index} aria-hidden="true">
          {index < roundedRating ? "\u2605" : "\u2606"}
        </span>
      ))}
    </div>
  );
}

function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function HomeReviewsCarousel({ reviews }) {
  const trackRef = useRef(null);
  const animationRef = useRef(null);
  const [googleReviews, setGoogleReviews] = useState([]);
  const [isSliding, setIsSliding] = useState(false);
  const visibleReviews = useMemo(() => (googleReviews.length ? googleReviews : reviews), [googleReviews, reviews]);

  function animateTo(targetLeft, duration = slideDuration) {
    const track = trackRef.current;
    if (!track) return;

    if (animationRef.current) {
      window.cancelAnimationFrame(animationRef.current);
    }

    const startLeft = track.scrollLeft;
    const distance = targetLeft - startLeft;
    const startTime = performance.now();

    setIsSliding(true);

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      track.scrollLeft = startLeft + distance * easeInOutCubic(progress);

      if (progress < 1) {
        animationRef.current = window.requestAnimationFrame(step);
        return;
      }

      track.scrollLeft = targetLeft;
      animationRef.current = null;
      setIsSliding(false);
    }

    animationRef.current = window.requestAnimationFrame(step);
  }

  function move(direction) {
    const track = trackRef.current;
    if (!track) return;

    const maxLeft = Math.max(track.scrollWidth - track.clientWidth, 0);
    const nextLeft = track.scrollLeft + direction * track.clientWidth;
    const targetLeft = direction < 0 && nextLeft < 0 ? maxLeft : nextLeft > maxLeft - 8 ? 0 : nextLeft;
    animateTo(targetLeft);
  }

  useEffect(() => {
    let mounted = true;

    fetchGoogleReviews(googleReviewsConfig)
      .then((items) => {
        if (!mounted || !items.length) return;
        setGoogleReviews(items);
      })
      .catch(() => {});

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const timer = window.setInterval(() => {
      if (document.hidden) return;

      const nextLeft = track.scrollLeft + track.clientWidth;
      const reachedEnd = nextLeft + track.clientWidth >= track.scrollWidth - 8;
      animateTo(reachedEnd ? 0 : nextLeft, 1120);
    }, 4400);

    return () => {
      window.clearInterval(timer);
      if (animationRef.current) {
        window.cancelAnimationFrame(animationRef.current);
      }
    };
  }, [visibleReviews.length]);

  return (
    <MotionSection className="section reviews-section">
      <div className="container reviews-layout">
        <div className="reviews-intro">
          <h2>Patients Love Us</h2>
          <p>The opinion of our patients is our best advertisement</p>
          <ButtonLink href={googleReviewUrl}>Write a review</ButtonLink>
        </div>

        <div className="review-carousel">
          <button className="review-arrow review-arrow-prev" type="button" onClick={() => move(-1)} aria-label="Previous reviews">
            <span aria-hidden="true">{"<"}</span>
          </button>

          <StaggerGrid className={`review-track ${isSliding ? "is-sliding" : ""}`} ref={trackRef}>
            {visibleReviews.map((review) => (
              <MotionCard className="review-card" key={`${review.name}-${review.time || review.text}`}>
                <div className="review-header">
                  {review.photoUrl ? (
                    <img className="review-avatar review-avatar-photo" src={review.photoUrl} alt="" />
                  ) : (
                    <div className="review-avatar">{getInitials(review.name)}</div>
                  )}
                  <div>
                    <h3>{review.name}</h3>
                    <span>{review.time || "Google review"}</span>
                  </div>
                  <GoogleIcon />
                </div>
                <Stars rating={review.rating} />
                <p>{review.text}</p>
                <a className="review-read-more" href={review.authorUrl || googleReviewUrl} target="_blank" rel="noreferrer">
                  Read more
                </a>
              </MotionCard>
            ))}
          </StaggerGrid>

          <button className="review-arrow review-arrow-next" type="button" onClick={() => move(1)} aria-label="Next reviews">
            <span aria-hidden="true">{">"}</span>
          </button>
        </div>
      </div>
    </MotionSection>
  );
}
