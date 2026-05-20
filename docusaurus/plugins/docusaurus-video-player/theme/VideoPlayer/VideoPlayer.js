import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import styles from './styles.module.css';

function isInIframe() {
  try { return window.self !== window.top; } catch { return true; }
}

const VideoPlayer = ({ src, width, height, muted = true, loop = true, autoPlay = true }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const inlineVideoRef = useRef(null);
  const expandedVideoRef = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [wasPlaying, setWasPlaying] = useState(false);

  // Handle Esc key press when video is expanded
  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === 'Escape' && isExpanded) {
        handleCloseExpanded();
      }
    };
    if (isExpanded) {
      document.addEventListener('keydown', handleEscKey);
    }
    return () => {
      document.removeEventListener('keydown', handleEscKey);
    };
  }, [isExpanded]);

  // Handle expanding the video
  const handleExpand = () => {
    if (inlineVideoRef.current) {
      setWasPlaying(!inlineVideoRef.current.paused);
      inlineVideoRef.current.pause();
      setCurrentTime(inlineVideoRef.current.currentTime);
    }
    if (isInIframe()) {
      try {
        window.parent.postMessage(
          { type: 'video-expand', src },
          window.location.origin,
        );
      } catch {
        setIsExpanded(true);
      }
      return;
    }
    setIsExpanded(true);
  };

  // Handle closing the expanded video
  const handleCloseExpanded = () => {
    if (expandedVideoRef.current) {
      const wasPlayingState = !expandedVideoRef.current.paused;
      const currentTimeState = expandedVideoRef.current.currentTime;
      expandedVideoRef.current.pause();
      setIsExpanded(false);
      // Update states after closing to ensure proper transition
      setWasPlaying(wasPlayingState);
      setCurrentTime(currentTimeState);
    }
  };

  // Apply current time to expanded video when it's created
  useEffect(() => {
    if (isExpanded && expandedVideoRef.current) {
      expandedVideoRef.current.currentTime = currentTime;
      if (wasPlaying) {
        expandedVideoRef.current.play();
      }
    }
  }, [isExpanded, currentTime, wasPlaying]);

  // Apply current time to inline video when expanded video is closed
  useEffect(() => {
    if (!isExpanded && inlineVideoRef.current) {
      inlineVideoRef.current.currentTime = currentTime;
      if (wasPlaying) {
        inlineVideoRef.current.play();
      }
    }
  }, [isExpanded, currentTime, wasPlaying]);

  return (
    <div className={styles.videoContainer}>
      <video 
        ref={inlineVideoRef}
        autoPlay={autoPlay}
        muted={muted}
        loop={loop}
        controls 
        playsInline
        className={styles.videoPlayer}
        width={width}
        height={height}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support embedding video, but you can <a href={src} target="_blank" rel="noopener noreferrer">download it</a>.
      </video>
      
      <button 
        className={`${styles.expandButton} ${styles.desktopOnly}`} 
        onClick={handleExpand}
        aria-label="Expand video"
      >
        <svg xmlns="https://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 3h7v2H5v5H3V3m11 0h7v7h-2V5h-5V3m5 11h2v7h-7v-2h5v-5m-14 0h2v5h5v2H3v-7z"/>
        </svg>
        Expand
      </button>

      {isExpanded &&
        createPortal(
          <div className={styles.overlay} onClick={handleCloseExpanded}>
            <div className={styles.overlayContent} onClick={(e) => e.stopPropagation()}>
              <button 
                className={styles.closeButton} 
                onClick={handleCloseExpanded}
                aria-label="Close video (Esc)"
                title="Close video (Esc)"
              >
                <svg xmlns="https://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                </svg>
                Close
              </button>
              <video 
                ref={expandedVideoRef}
                loop={loop}
                controls 
                className={styles.expandedVideo}
              >
                <source src={src} type="video/mp4" />
              </video>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default VideoPlayer;