import { useEffect, useRef, useState } from 'react';

const VIDEO_URL = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260715_090628_7052d8a6-a094-4341-a4a2-ad58493a67a9.mp4';
const MAX_CAPTURE_WIDTH = 960;
const FPS = 30;
const FRAME_INTERVAL = 1000 / FPS;

export default function BoomerangVideoBg() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [framesReady, setFramesReady] = useState(false);
  const framesRef = useRef<ImageData[]>([]);
  const frameIndexRef = useRef(0);
  const directionRef = useRef<'forward' | 'reverse'>('forward');
  const animationIdRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number>(0);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const captureCanvas = document.createElement('canvas');
    const captureCtx = captureCanvas.getContext('2d', { willReadFrequently: true });
    if (!captureCtx) return;

    const frames: ImageData[] = [];
    const capturedTimes = new Set<number>();
    let isCapturing = false;

    const captureFrame = () => {
      if (!isCapturing || video.paused || video.ended) return;

      const currentTime = Math.floor(video.currentTime * 1000);
      if (capturedTimes.has(currentTime)) {
        requestNextFrame();
        return;
      }

      capturedTimes.add(currentTime);

      // Calculate scaled dimensions
      const scale = Math.min(MAX_CAPTURE_WIDTH / video.videoWidth, 1);
      const width = Math.floor(video.videoWidth * scale);
      const height = Math.floor(video.videoHeight * scale);

      captureCanvas.width = width;
      captureCanvas.height = height;

      captureCtx.drawImage(video, 0, 0, width, height);
      const imageData = captureCtx.getImageData(0, 0, width, height);
      frames.push(imageData);

      requestNextFrame();
    };

    const requestNextFrame = () => {
      if ('requestVideoFrameCallback' in video) {
        (video as any).requestVideoFrameCallback(captureFrame);
      } else {
        requestAnimationFrame(captureFrame);
      }
    };

    const handleLoadedMetadata = () => {
      const scale = Math.min(MAX_CAPTURE_WIDTH / video.videoWidth, 1);
      canvas.width = Math.floor(video.videoWidth * scale);
      canvas.height = Math.floor(video.videoHeight * scale);
    };

    const handlePlay = () => {
      isCapturing = true;
      requestNextFrame();
    };

    const handleEnded = () => {
      isCapturing = false;
      framesRef.current = frames;
      setFramesReady(true);

      // Start boomerang playback
      startBoomerangPlayback();
    };

    const startBoomerangPlayback = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const animate = (timestamp: number) => {
        if (!lastFrameTimeRef.current) {
          lastFrameTimeRef.current = timestamp;
        }

        const elapsed = timestamp - lastFrameTimeRef.current;

        if (elapsed >= FRAME_INTERVAL) {
          lastFrameTimeRef.current = timestamp;

          const frames = framesRef.current;
          if (frames.length === 0) return;

          const currentIndex = frameIndexRef.current;
          const imageData = frames[currentIndex];

          ctx.putImageData(imageData, 0, 0);

          // Update frame index for ping-pong
          if (directionRef.current === 'forward') {
            if (currentIndex >= frames.length - 1) {
              directionRef.current = 'reverse';
              frameIndexRef.current = frames.length - 2;
            } else {
              frameIndexRef.current++;
            }
          } else {
            if (currentIndex <= 0) {
              directionRef.current = 'forward';
              frameIndexRef.current = 1;
            } else {
              frameIndexRef.current--;
            }
          }
        }

        animationIdRef.current = requestAnimationFrame(animate);
      };

      animationIdRef.current = requestAnimationFrame(animate);
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('play', handlePlay);
    video.addEventListener('ended', handleEnded);

    // Start playing the video
    video.play().catch(err => console.error('Video play failed:', err));

    return () => {
      isCapturing = false;
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('ended', handleEnded);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 scale-[1.15] origin-top overflow-hidden">
      <video
        ref={videoRef}
        src={VIDEO_URL}
        muted
        playsInline
        preload="auto"
        crossOrigin="anonymous"
        className="w-full h-full object-cover object-top"
        style={{ display: framesReady ? 'none' : 'block' }}
      />
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover object-top"
        style={{ display: framesReady ? 'block' : 'none' }}
      />
    </div>
  );
}
