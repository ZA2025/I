
"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./LikeButton.module.scss";

type LikeButtonProps = {
  isFloating?: boolean;
};

export default function LikeButton({
  isFloating = false,
}: LikeButtonProps) {
  const [count, setCount] = useState(0);
  const [liked, setLiked] = useState(false);
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadLikes() {
      try {
        const response = await fetch("/api/likes", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Unable to load likes");
        }

        const data = await response.json();

        setCount(data.count);
        setLiked(data.liked);
        setReady(true);
      } catch {
        setError("Love is temporarily unavailable");
      }
    }

    loadLikes();
  }, []);

  async function toggleLike() {
    if (loading || !ready) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/likes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          liked: !liked,
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to update likes");
      }

      const data = await response.json();

      setCount(data.count);
      setLiked(data.liked);
    } catch {
      setError("Please try again");
    } finally {
      setLoading(false);
    }
  }

  const heartButton = (floating = false) => (
    <button
      type="button"
      className={[
        "menu-object",
        styles.likeButton,
        liked ? styles.liked : "",
        floating ? styles.floating : "",
        !floating && isFloating ? styles.hidden : "",
      ]
        .filter(Boolean)
        .join(" ")}
      onClick={toggleLike}
      disabled={loading || !ready}
      aria-pressed={liked}
      aria-label="Like this website"
      aria-hidden={!floating && isFloating ? true : undefined}
      tabIndex={!floating && isFloating ? -1 : undefined}
      title={
        error ||
        (liked
          ? "Remove your love"
          : "Like what you see? Leave a little love.")
      }
    >
      <span className="menu-label">
        LOVE
      </span>

      <svg
        viewBox="0 0 100 86"
        className={styles.heart}
        aria-hidden="true"
      >
        <path
          d="M50 77 C42 69 8 48 8 27
             C8 5 36 0 50 23
             C64 0 92 5 92 27
             C92 48 58 69 50 77Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>

      <span
        className={styles.likeCount}
        aria-live="polite"
      >
        {ready ? count : "—"}{" "}
        {count === 1 ? "LOVE" : "LOVES"}
      </span>

      {!floating && (
        <span
          className={styles.message}
          aria-live="polite"
        >
          {error ||
            (liked
              ? "Thank you for the love! ♡"
              : "Like what you see? Leave a little love.")}
        </span>
      )}
    </button>
  );

  return (
    <>
      {heartButton()}

      {isFloating &&
        typeof document !== "undefined" &&
        createPortal(
          heartButton(true),
          document.body
        )}
    </>
  );
}
