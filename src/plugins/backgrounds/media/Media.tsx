import React from "react";
import { useObjectUrl } from "../../../hooks";
import { db } from "../../../db/state";
import { useValue } from "../../../lib/db/react";
import Backdrop from "../../../views/shared/Backdrop";
import "./Media.sass";
import { defaultCache, Props } from "./types";

const Media: React.FC<Props> = ({ data, cache = defaultCache }) => {
  const [index, setIndex] = React.useState(() => Math.floor(Math.random() * cache.length));
  const [prevIndex, setPrevIndex] = React.useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = React.useState(false);

  React.useEffect(() => {
    if (!data?.slideshow || cache.length <= 1) return;

    const interval = (data.slideshowInterval || 60) * 1000;
    const timer = setInterval(() => {
      setIsTransitioning(true);
      setPrevIndex(index);
      
      let next = Math.floor(Math.random() * cache.length);
      if (cache.length > 1 && next === index) {
        next = (next + 1) % cache.length;
      }
      
      // Delay changing the actual index to allow transition
      setTimeout(() => {
        setIndex(next);
        setTimeout(() => {
          setIsTransitioning(false);
          setPrevIndex(null);
        }, 600);
      }, 50);
    }, interval);

    return () => clearInterval(timer);
  }, [data?.slideshow, data?.slideshowInterval, cache.length, index]);

  const item = cache[index];
  const prevItem = prevIndex !== null ? cache[prevIndex] : null;
  const url = useObjectUrl(item);
  const prevUrl = useObjectUrl(prevItem);
  const background = useValue(db, "background");
  const { scale } = background.display;
  const transition = data?.transition || "fade";

  if (!item || !url) return null;

  const isVideo = item.type.match(/^video\/(mp4|webm|ogg)$/);
  const isPrevVideo = prevItem?.type.match(/^video\/(mp4|webm|ogg)$/);

  const getTransitionClass = () => {
    if (!isTransitioning) return "";
    return `transition-${transition}`;
  };

  return (
    <div className={`Media-container ${getTransitionClass()}`}>
      {/* Previous image/video (fading out) */}
      {prevItem && prevUrl && isTransitioning && (
        <Backdrop
          className={`Image fullscreen prev-media`}
          url={isPrevVideo ? undefined : prevUrl}
        >
          {isPrevVideo && (
            <video
              autoPlay
              loop
              muted
              className="video"
              src={prevUrl}
              style={{
                objectFit: scale ? "cover" : "contain"
              }}
            />
          )}
        </Backdrop>
      )}
      
      {/* Current image/video (fading in) */}
      <Backdrop
        className={`Image fullscreen current-media ${isTransitioning ? 'entering' : ''}`}
        url={isVideo ? undefined : url}
      >
        {isVideo && (
          <video
            autoPlay
            loop
            className="video"
            src={url}
            style={{
              objectFit: scale ? "cover" : "contain"
            }}
          />
        )}
      </Backdrop>
    </div>
  );
};

export default Media;
