import { useRef, useState } from 'react';
import { toast } from 'sonner';
import type { CoverCanvasProps } from '@/layouts/CoverCanvas';
import { exportImage, exportPdf, safeFileName, type ImageFormat } from '@/lib/exportCover';

/**
 * Export always renders a fresh native-size (794x1123) offscreen copy of the current cover, so the
 * output is identical on every screen size and unaffected by the preview's CSS scaling.
 */
export function useCoverExport(canvasProps: CoverCanvasProps) {
  const [isExporting, setIsExporting] = useState(false);
  const propsRef = useRef(canvasProps);
  propsRef.current = canvasProps;
  // A ref (not state) so two quick clicks in the same tick cannot start two exports.
  const busyRef = useRef(false);

  /** `task` may return a replacement success message (used for the WebP -> PNG fallback). */
  const run = async (
    task: (props: CoverCanvasProps, base: string) => Promise<string | void>,
    ok: string,
    fail: string,
  ) => {
    if (busyRef.current) return;
    busyRef.current = true;
    setIsExporting(true);
    try {
      const message = await task(propsRef.current, safeFileName(propsRef.current.data.projectTitle));
      if (message) toast.info(message);
      else toast.success(ok);
    } catch (error) {
      console.error('Cover export failed', error);
      toast.error(fail);
    } finally {
      busyRef.current = false;
      setIsExporting(false);
    }
  };

  const downloadAsPDF = () => run(exportPdf, 'PDF downloaded successfully!', 'Failed to generate PDF. Please try again.');

  const downloadAsImage = (format: ImageFormat) =>
    run(
      async (props, base) => {
        const actual = await exportImage(props, base, format);
        if (actual !== format) {
          return `Your browser cannot save ${format.toUpperCase()}, so a ${actual.toUpperCase()} image was downloaded instead.`;
        }
      },
      `${format.toUpperCase()} image downloaded successfully!`,
      'Failed to generate image. Please try again.',
    );

  return { downloadAsPDF, downloadAsImage, isExporting };
}
