import React, { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { useCoverData } from '@/hooks/useCoverData';
import { useLayoutState } from '@/hooks/useLayoutState';
import { useCoverExport } from '@/hooks/useCoverExport';
import { useAutosave } from '@/hooks/useAutosave';
import { clearPersisted, loadPersisted, type PersistedState, type SaveWarning } from '@/lib/persistence';
import type { CoverCanvasProps } from '@/layouts/CoverCanvas';

import LayoutGallery from './cover-page/LayoutGallery';
import BasicInformation from './cover-page/BasicInformation';
import CourseDetails from './cover-page/CourseDetails';
import StudentInstructorSection from './cover-page/StudentInstructorSection';
import DownloadOptions from './cover-page/DownloadOptions';
import CoverPreview from './cover-page/CoverPreview';
import ResetAllButton from './cover-page/ResetAllButton';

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
  } = useCoverData(initial);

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

  return (
    <div className="min-h-screen bg-gradient-subtle p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-display font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
            University Cover Page Generator
          </h1>
          <p className="text-muted-foreground text-lg">
            Create professional cover pages for your academic projects
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:h-screen">
          <div className="lg:overflow-y-auto lg:max-h-full lg:pr-2 space-y-6">
            <div className="flex justify-end">
              <ResetAllButton onConfirm={handleResetAll} />
            </div>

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
            />

            <DownloadOptions
              onDownloadPDF={downloadAsPDF}
              onDownloadImage={downloadAsImage}
              isExporting={isExporting}
            />

            <BasicInformation
              coverData={coverData}
              visibility={visibility}
              logoInputRef={logoInputRef}
              onUpdateCoverData={updateCoverData}
              onUpdateVisibility={updateVisibility}
              onLogoUpload={handleLogoUpload}
              universityNameOverride={overrides.universityName}
              onUniversityNameFontChange={handleUniversityNameFontChange}
            />

            <CourseDetails
              coverData={coverData}
              visibility={visibility}
              onUpdateCoverData={updateCoverData}
              onUpdateVisibility={updateVisibility}
              projectTitleOverride={overrides.projectTitle}
              onProjectTitleFontChange={handleProjectTitleFontChange}
              showSubmissionDateBorder={showSubmissionDateBorder}
              onSubmissionDateBorderChange={setShowSubmissionDateBorder}
            />

            <StudentInstructorSection
              coverData={coverData}
              visibility={visibility}
              onUpdateCoverData={updateCoverData}
              onUpdateVisibility={updateVisibility}
            />
          </div>

          <div className="lg:overflow-y-auto lg:max-h-full">
            <CoverPreview canvasProps={canvasProps} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoverPage;
