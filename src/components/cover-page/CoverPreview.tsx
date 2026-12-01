import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import type { CoverCanvasProps } from '@/layouts/CoverCanvas';
import ScaledCanvas from './ScaledCanvas';

interface CoverPreviewProps {
  canvasProps: CoverCanvasProps;
}

/** Live preview: the selected layout at native A4 size, scaled to fit the column. */
const CoverPreview: React.FC<CoverPreviewProps> = ({ canvasProps }) => (
  <section aria-label="Cover page preview" className="lg:sticky lg:top-0">
    <Card className="shadow-professional">
      <CardContent className="p-2">
        <div className="mx-auto" style={{ boxShadow: '0 0 0 1px hsl(var(--border))' }}>
          <ScaledCanvas canvasProps={canvasProps} maxScale={1} />
        </div>
      </CardContent>
    </Card>
  </section>
);

export default CoverPreview;
