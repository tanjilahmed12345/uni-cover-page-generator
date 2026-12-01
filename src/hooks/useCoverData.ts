import { useState, useRef, useCallback } from 'react';
import { toast } from 'sonner';
import type { CoverPageData, VisibilityState } from '@/types/cover-page';
import type { FontOverride } from '@/layouts/types';
import { DEFAULT_COVER_DATA, DEFAULT_VISIBILITY, DEFAULT_OVERRIDES } from '@/constants/cover-page';
import type { PersistedState } from '@/lib/persistence';

const MAX_LOGO_SIZE = 5 * 1024 * 1024; // 5MB

export type OverrideKey = 'universityName' | 'projectTitle';

export function useCoverData(initial?: PersistedState | null) {
  const logoInputRef = useRef<HTMLInputElement>(null);

  const [coverData, setCoverData] = useState<CoverPageData>(initial?.coverData ?? DEFAULT_COVER_DATA);
  const [visibility, setVisibility] = useState<VisibilityState>(initial?.visibility ?? DEFAULT_VISIBILITY);
  const [overrides, setOverrides] = useState<Record<OverrideKey, FontOverride>>(
    initial?.overrides ?? { ...DEFAULT_OVERRIDES },
  );
  const [showSubmissionDateBorder, setShowSubmissionDateBorder] = useState(initial?.dateBorder ?? false);

  const updateCoverData = (path: string, value: string | number | boolean) => {
    setCoverData(prev => {
      const keys = path.split('.');
      const newData = { ...prev };
      let current: Record<string, unknown> = newData;

      for (let i = 0; i < keys.length - 1; i++) {
        current[keys[i]] = { ...(current[keys[i]] as Record<string, unknown>) };
        current = current[keys[i]] as Record<string, unknown>;
      }

      current[keys[keys.length - 1]] = value;
      return newData;
    });
  };

  const updateVisibility = (key: keyof VisibilityState, value: boolean) => {
    setVisibility(prev => ({ ...prev, [key]: value }));
  };

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;
    // Clear the input on every path (including rejected files) so picking the same file again fires `change`.
    // The File object stays valid after the value is cleared.
    input.value = '';

    if (!file.type.startsWith('image/')) {
      toast.error('Please upload a valid image file.');
      return;
    }

    if (file.size > MAX_LOGO_SIZE) {
      toast.error('Logo file must be under 5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result;
      if (typeof result === 'string') {
        updateCoverData('logoUrl', result);
      }
    };
    reader.onerror = () => {
      toast.error('Failed to read the image file.');
    };
    reader.readAsDataURL(file);
  };

  const makeOverrideHandler = (key: OverrideKey) => (property: string, value: string) => {
    if (property === 'size' || property === 'family' || property === 'style') {
      setOverrides(prev => ({ ...prev, [key]: { ...prev[key], [property]: value } }));
    }
  };

  const handleUniversityNameFontChange = makeOverrideHandler('universityName');
  const handleProjectTitleFontChange = makeOverrideHandler('projectTitle');

  const resetCoverData = useCallback(() => {
    setCoverData({ ...DEFAULT_COVER_DATA, submissionDate: new Date().toLocaleDateString('en-GB') });
    setVisibility(DEFAULT_VISIBILITY);
    setOverrides({ ...DEFAULT_OVERRIDES });
    setShowSubmissionDateBorder(false);
  }, []);

  return {
    coverData,
    setCoverData,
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
  };
}
