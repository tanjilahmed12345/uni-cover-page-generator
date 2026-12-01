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

  const run = async (task: (props: CoverCanvasProps, base: string) => Promise<void>, ok: string, fail: string) => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      await task(propsRef.current, safeFileName(propsRef.current.data.projectTitle));
      toast.success(ok);
    } catch (error) {
      console.error('Cover export failed', error);
      toast.error(fail);
    } finally {
      setIsExporting(false);
    }
  };

  const downloadAsPDF = () => run(exportPdf, 'PDF downloaded successfully!', 'Failed to generate PDF. Please try again.');

  const downloadAsImage = (format: ImageFormat) =>
    run(
      (props, base) => exportImage(props, base, format),
      `${format.toUpperCase()} image downloaded successfully!`,
      'Failed to generate image. Please try again.',
    );

  return { downloadAsPDF, downloadAsImage, isExporting };
}
