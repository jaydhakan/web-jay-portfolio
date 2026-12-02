import Image from "next/image";
import { sections, uiCopy, type MediaImage, type ProjectMedia } from "@/data/content";
import { publicImageExists } from "@/lib/images";

/**
 * Case-study proof media. Each section renders ONLY when it has something real:
 * images whose files are missing from /public are dropped, and a section with
 * nothing left disappears entirely (heading, sidebar link and all). So entries
 * can be added to data/content.ts before the files land without showing gaps.
 */

const isLocal = (src: string) => src.startsWith("/");

export function availableImages(images?: MediaImage[]): MediaImage[] {
  return (images ?? []).filter((img) => !isLocal(img.src) || publicImageExists(img.src));
}

export function availableVideo(video?: ProjectMedia["video"]) {
  if (!video?.src) return null;
  if (isLocal(video.src)) return publicImageExists(video.src) ? video : null;
  return /^https:\/\//.test(video.src) ? video : null;
}

/** Turn a YouTube / Loom / Vimeo share link into its embed URL. */
function embedUrl(src: string): string {
  const yt = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/.exec(src);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  const loom = /loom\.com\/share\/([\w-]+)/.exec(src);
  if (loom) return `https://www.loom.com/embed/${loom[1]}`;
  const vimeo = /vimeo\.com\/(\d+)/.exec(src);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;
  return src;
}

/** `zoomable`: the image links to the full-size file in a new tab, for
    diagrams that are unreadable at phone width (CS-31). */
function Figure({ img, zoomable = false }: { img: MediaImage; zoomable?: boolean }) {
  const image = (
    <Image
      src={img.src}
      alt={img.alt}
      width={img.width}
      height={img.height}
      sizes="(min-width: 1024px) 768px, 100vw"
      className="h-auto w-full"
    />
  );
  return (
    <figure>
      {zoomable ? (
        <a
          href={img.src}
          target="_blank"
          rel="noopener noreferrer"
          className="surface-card surface-card-link block overflow-hidden"
        >
          {image}
          <span className="sr-only">
            {" "}
            {sections.caseStudy.openFullSize} {uiCopy.newTab}
          </span>
        </a>
      ) : (
        <div className="surface-card overflow-hidden">{image}</div>
      )}
      {img.caption && (
        <figcaption className="mt-3 text-sm leading-relaxed text-ink-dim">{img.caption}</figcaption>
      )}
    </figure>
  );
}

export function ArchitectureSection({ id, heading, images }: { id: string; heading: string; images: MediaImage[] }) {
  if (images.length === 0) return null;
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="mt-14 font-display text-2xl font-semibold text-ink">{heading}</h2>
      <div className="mt-6 space-y-10">
        {images.map((img) => (
          <Figure key={img.src} img={img} zoomable />
        ))}
      </div>
    </section>
  );
}

export function DemoSection({
  id,
  heading,
  screenshots,
  video,
}: {
  id: string;
  heading: string;
  screenshots: MediaImage[];
  video: ProjectMedia["video"] | null;
}) {
  if (!video && screenshots.length === 0) return null;
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="mt-14 font-display text-2xl font-semibold text-ink">{heading}</h2>

      {video && (
        <div className="surface-card mt-6 overflow-hidden">
          {isLocal(video.src) ? (
            <video
              controls
              preload="none"
              playsInline
              poster={video.poster}
              className="aspect-video w-full"
              aria-label={video.title}
            >
              <source src={video.src} type={video.src.endsWith(".webm") ? "video/webm" : "video/mp4"} />
              {video.captions && publicImageExists(video.captions) && (
                <track
                  kind="captions"
                  src={video.captions}
                  srcLang="en"
                  label={sections.caseStudy.captionsLabel}
                  default
                />
              )}
            </video>
          ) : (
            <iframe
              src={embedUrl(video.src)}
              title={video.title}
              loading="lazy"
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              className="aspect-video w-full"
            />
          )}
        </div>
      )}

      {screenshots.length > 0 && (
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          {screenshots.map((img, i) => (
            <div key={img.src} className={screenshots.length % 2 === 1 && i === 0 ? "sm:col-span-2" : ""}>
              <Figure img={img} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
