import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { useCoverData } from '@/hooks/useCoverData';
import { useLayoutState } from '@/hooks/useLayoutState';
import { useCoverExport } from '@/hooks/useCoverExport';
import { useAutosave } from '@/hooks/useAutosave';
import { clearPersisted, loadPersisted, type PersistedState, type SaveWarning } from '@/lib/persistence';
import type { CoverCanvasProps } from '@/layouts/CoverCanvas';

import { useMediaQuery } from '@/hooks/useMediaQuery';
import { pickSurprise } from '@/lib/surprise';
import { formatCoverDate } from '@/lib/coverDate';
import { getLayout } from '@/layouts/registry';
import { navigationList, stepLayoutId } from './cover-page/layoutFilter';
import { getPalette } from '@/layouts/palettes';
import { DEFAULT_COVER_DATA, DEFAULT_VISIBILITY } from '@/constants/cover-page';
import type { VisibilityState } from '@/types/cover-page';

import AppHeader from './app/AppHeader';
import AppFooter from './app/AppFooter';
import MobileShell from './app/MobileShell';
import LayoutGallery from './cover-page/LayoutGallery';
import LayoutBrowser from './cover-page/LayoutBrowser';
import EditorForm from './cover-page/EditorForm';
import DownloadOptions from './cover-page/DownloadOptions';
import CoverPreview from './cover-page/CoverPreview';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const WARNING_MESSAGES: Record<SaveWarning, string> = {
  'logo-too-large': 'Your logo is too large to save in this browser, so it will not be restored after a reload.',
  'storage-unavailable': 'Autosave is unavailable in this browser. Your changes will be lost when you close the page.',
  'quota-exceeded': 'Browser storage is full, so your latest changes could not be saved.',
};

const CoverPage: React.FC = () => {
  // Restored once on first render, then handed to the state hooks as their initial values.
  const [initial] = useState<PersistedState | null>(() => loadPersisted());

  const {
    coverData,
    visibility,
    updateCoverData,
    updateVisibility,
    handleLogoUpload,
    logoInputRef,
    overrides,
    handleUniversityNameFontChange,
    handleProjectTitleFontChange,
    showSubmissionDateBorder,
    setShowSubmissionDateBorder,
    resetCoverData,
    setCoverData,
  } = useCoverData(initial);

  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const isWide = useMediaQuery('(min-width: 1280px)');
  const [browserOpen, setBrowserOpen] = useState(false);
  const browserOpenerRef = useRef<HTMLElement | null>(null);
  const openBrowser = () => {
    browserOpenerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setBrowserOpen(true);
  };

  const layoutState = useLayoutState(initial);
  const { layout, palette, fonts } = layoutState;

  const canvasProps = useMemo<CoverCanvasProps>(
    () => ({
      layout,
      data: coverData,
      visibility,
      palette,
      fonts,
      overrides,
      options: { dateBorder: showSubmissionDateBorder },
    }),
    [layout, coverData, visibility, palette, fonts, overrides, showSubmissionDateBorder],
  );

  const persistable = useMemo<PersistedState>(
    () => ({
      coverData,
      visibility,
      layoutId: layoutState.layoutId,
      paletteId: layoutState.paletteId,
      fontPairId: layoutState.fontPairId,
      overrides,
      dateBorder: showSubmissionDateBorder,
    }),
    [coverData, visibility, layoutState.layoutId, layoutState.paletteId, layoutState.fontPairId, overrides, showSubmissionDateBorder],
  );

  useAutosave(persistable, (warning) => {
    if (warning) toast.warning(WARNING_MESSAGES[warning], { id: `autosave-${warning}` });
  });

  const { downloadAsPDF, downloadAsImage, isExporting } = useCoverExport(canvasProps);

  const handleResetAll = () => {
    clearPersisted();
    resetCoverData();
    layoutState.resetAll();
    toast.success('Everything was reset.');
  };

  const handleLoadSample = () => {
    setCoverData({ ...DEFAULT_COVER_DATA, submissionDate: formatCoverDate(new Date()) });
    (Object.keys(DEFAULT_VISIBILITY) as (keyof VisibilityState)[]).forEach((key) => updateVisibility(key, true));
    toast.success('Sample details loaded.');
  };

  const handleShuffle = () => {
    const pick = pickSurprise(layoutState.layoutId);
    layoutState.selectLayout(pick.layoutId);
    layoutState.setPaletteId(pick.paletteId);
    toast.success(`${getLayout(pick.layoutId)?.name ?? 'Layout'} in ${getPalette(pick.paletteId)?.name ?? 'a new'} colours.`);
  };

  // The gallery reports what it currently lists; Previous / Next step through that order.
  const [visibleIds, setVisibleIds] = useState<string[]>([]);
  const navList = useMemo(() => navigationList(visibleIds, layoutState.layoutId), [visibleIds, layoutState.layoutId]);
  const layoutPosition = useMemo(
    () => ({ index: Math.max(0, navList.indexOf(layoutState.layoutId)) + 1, total: navList.length }),
    [navList, layoutState.layoutId],
  );
  const { selectLayout } = layoutState;
  const stepLayout = useCallback(
    (direction: 1 | -1) => {
      const next = stepLayoutId(navList, layoutState.layoutId, direction);
      if (next) selectLayout(next);
    },
    [navList, layoutState.layoutId, selectLayout],
  );

  // "[" and "]" switch layout unless the user is typing, a dialog is open or a modifier is held.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.key !== '[' && e.key !== ']') || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
      // Holding the key down or composing text (IME) must not flip through layouts.
      if (e.repeat || e.isComposing) return;
      const target = e.target instanceof HTMLElement ? e.target : null;
      if (
        target?.closest(
          'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"], [role="combobox"], [role="dialog"]',
        )
      ) {
        return;
      }
      if (browserOpen) return;
      e.preventDefault();
      stepLayout(e.key === ']' ? 1 : -1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stepLayout, browserOpen]);

  const layoutOptions = useMemo(() => ({ dateBorder: showSubmissionDateBorder }), [showSubmissionDateBorder]);

  const download = (className?: string) => (
    <DownloadOptions
      onDownloadPDF={downloadAsPDF}
      onDownloadImage={downloadAsImage}
      isExporting={isExporting}
      className={className}
    />
  );

  const editor = (
    <EditorForm
      coverData={coverData}
      visibility={visibility}
      logoInputRef={logoInputRef}
      onUpdateCoverData={updateCoverData}
      onUpdateVisibility={updateVisibility}
      onLogoUpload={handleLogoUpload}
      overrides={overrides}
      onUniversityNameFontChange={handleUniversityNameFontChange}
      onProjectTitleFontChange={handleProjectTitleFontChange}
      showSubmissionDateBorder={showSubmissionDateBorder}
      onSubmissionDateBorderChange={setShowSubmissionDateBorder}
      onLoadSample={handleLoadSample}
      onResetAll={handleResetAll}
    />
  );

  const gallery = (
    <LayoutGallery
      data={coverData}
      visibility={visibility}
      overrides={overrides}
      dateBorder={showSubmissionDateBorder}
      layoutId={layoutState.layoutId}
      palette={palette}
      fonts={fonts}
      isLayoutDefault={layoutState.isLayoutDefault}
      onSelectLayout={layoutState.selectLayout}
      onSelectPalette={layoutState.setPaletteId}
      onSelectFontPair={layoutState.setFontPairId}
      onResetToLayoutDefault={layoutState.resetToLayoutDefault}
      onBrowse={openBrowser}
      onShuffle={handleShuffle}
      onVisibleIdsChange={setVisibleIds}
    />
  );

  const browser = (
    <LayoutBrowser
      open={browserOpen}
      onOpenChange={setBrowserOpen}
      data={coverData}
      visibility={visibility}
      overrides={overrides}
      options={layoutOptions}
      layoutId={layoutState.layoutId}
      onSelectLayout={layoutState.selectLayout}
      onShuffle={handleShuffle}
      returnFocusRef={browserOpenerRef}
    />
  );

  if (!isDesktop) {
    return (
      <div className="flex h-[100dvh] flex-col overflow-hidden bg-background">
        <AppHeader />
        <MobileShell
          editor={
            <>
              {editor}
              <AppFooter className="mt-6 space-y-0.5 pb-2" />
            </>
          }
          preview={<CoverPreview
              canvasProps={canvasProps}
              compact
              onShuffle={handleShuffle}
              onPrevLayout={() => stepLayout(-1)}
              onNextLayout={() => stepLayout(1)}
              layoutPosition={layoutPosition}
            />}
          layouts={gallery}
          download={download('flex-1')}
        />
        {browser}
      </div>
    );
  }

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden bg-background">
      <AppHeader actions={download()} />

      <main
        className="grid min-h-0 flex-1"
        style={{ gridTemplateColumns: isWide ? '390px minmax(0, 1fr) 340px' : '370px minmax(0, 1fr)' }}
      >
        {isWide ? (
          <aside id="editor" aria-label="Cover details" className="app-scroll min-h-0 overflow-y-auto border-r bg-muted/30 p-4">
            {editor}
          </aside>
        ) : (
          <aside id="editor" aria-label="Editor" className="min-h-0 border-r bg-muted/30">
            <Tabs defaultValue="content" className="flex h-full min-h-0 flex-col">
              <TabsList className="mx-4 mt-3 grid shrink-0 grid-cols-2">
                <TabsTrigger value="content">Content</TabsTrigger>
                <TabsTrigger value="design">Layouts and theme</TabsTrigger>
              </TabsList>
              <TabsContent value="content" forceMount className="app-scroll mt-0 min-h-0 flex-1 overflow-y-auto p-4 data-[state=inactive]:hidden">
                {editor}
              </TabsContent>
              <TabsContent value="design" forceMount className="app-scroll mt-0 min-h-0 flex-1 overflow-y-auto p-4 data-[state=inactive]:hidden">
                {gallery}
              </TabsContent>
            </Tabs>
          </aside>
        )}

        <div className="min-h-0 min-w-0 pt-1">
          <CoverPreview
            canvasProps={canvasProps}
            onPrevLayout={() => stepLayout(-1)}
            onNextLayout={() => stepLayout(1)}
            layoutPosition={layoutPosition}
          />
        </div>

        {isWide && (
          <aside aria-label="Layouts and theme" className="app-scroll min-h-0 overflow-y-auto border-l bg-muted/30 p-4">
            {gallery}
          </aside>
        )}
      </main>

      <AppFooter className="flex shrink-0 items-center justify-between gap-4 border-t bg-card/70 px-5 py-2 [&>p]:m-0 [&>p]:truncate [&>p:last-child]:hidden xl:[&>p:last-child]:block" />
      {browser}
    </div>
  );
};

export default CoverPage;
