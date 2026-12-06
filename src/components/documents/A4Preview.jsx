import React, { useLayoutEffect, useRef, useState } from "react";
import useLanguage from "../../hooks/useLanguage";
import { Download, Eye } from "lucide-react";

const PAPER_WIDTH = 794;
const PAPER_HEIGHT = PAPER_WIDTH * 297 / 210;
const PAPER_PADDING = 48;
const CONTENT_HEIGHT = PAPER_HEIGHT - 2 * PAPER_PADDING;

export default function A4Preview({ contentClassName, documentLanguage, html, onExport }) {
  const { text } = useLanguage();
  const frameRef = useRef(null);
  const measureRef = useRef(null);
  const [scale, setScale] = useState(0);
  const [pageCount, setPageCount] = useState(1);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    const measure = measureRef.current;
    const observeSize = new ResizeObserver((entries) => {
      for (const { target, contentRect } of entries) {
        if (target === frame && contentRect.width && contentRect.height) {
          setScale(Math.min(contentRect.width / PAPER_WIDTH, contentRect.height / PAPER_HEIGHT, 1));
        }
        if (target === measure && frame.clientWidth) {
          setPageCount(Math.max(1, Math.ceil(contentRect.height / CONTENT_HEIGHT)));
        }
      }
    });

    observeSize.observe(frame);
    observeSize.observe(measure);
    return () => observeSize.disconnect();
  }, []);

  return (
    <section className="preview-pane" aria-label={text.documentPreview}>
      <div className="pane-heading">
        <h2><Eye size={16} aria-hidden="true" /> {text.preview}</h2>
        <span className="paper-size">A4</span>
      </div>
      <div className="preview-stage">
        <div className="a4-preview-measure" aria-hidden="true" lang={documentLanguage}>
          <div
            ref={measureRef}
            className={contentClassName}
            style={{ width: PAPER_WIDTH - 2 * PAPER_PADDING }}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
        <div
          className="preview-frame"
          ref={frameRef}
          role="region"
          aria-label={text.previewPages}
          tabIndex={pageCount > 1 ? 0 : undefined}
        >
          {scale > 0 && Array.from({ length: pageCount }, (_, pageIndex) => (
            <div
              className="paper-footprint"
              key={pageIndex}
              style={{ width: PAPER_WIDTH * scale, height: PAPER_HEIGHT * scale }}
            >
              <article
                className="a4-preview-page"
                lang={documentLanguage}
                aria-hidden={pageIndex > 0 || undefined}
                style={{
                  width: PAPER_WIDTH,
                  height: PAPER_HEIGHT,
                  padding: PAPER_PADDING,
                  transform: `scale(${scale})`,
                }}
              >
                <div className="a4-preview-content-viewport" style={{ height: CONTENT_HEIGHT }}>
                  <div
                    className={contentClassName}
                    style={{ transform: `translateY(-${pageIndex * CONTENT_HEIGHT}px)` }}
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
      <div className="preview-footer">
        <button className="export-button" type="button" onClick={onExport}>
          <Download size={16} aria-hidden="true" /> {text.exportPdf}
        </button>
      </div>
    </section>
  );
}
