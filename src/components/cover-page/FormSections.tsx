import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import type { CoverPageData, VisibilityState } from '@/types/cover-page';
import type { FontOverride } from '@/layouts/types';
import { DOCUMENT_TYPES } from '@/constants/cover-page';
import FormFieldWithVisibility from './FormFieldWithVisibility';
import FontCustomizer from './FontCustomizer';
import LogoUploader from './LogoUploader';
import DatePickerButton from './DatePickerField';
import VisibilityToggle from './VisibilityToggle';

/** Props shared by every form section. */
export interface SectionProps {
  coverData: CoverPageData;
  visibility: VisibilityState;
  onUpdateCoverData: (path: string, value: string | number | boolean) => void;
  onUpdateVisibility: (key: keyof VisibilityState, value: boolean) => void;
}

export const UniversitySection: React.FC<
  SectionProps & {
    logoInputRef: React.RefObject<HTMLInputElement>;
    onLogoUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
    universityNameOverride: FontOverride;
    onUniversityNameFontChange: (property: string, value: string) => void;
  }
> = ({ coverData, visibility, onUpdateCoverData, onUpdateVisibility, logoInputRef, onLogoUpload, universityNameOverride, onUniversityNameFontChange }) => (
  <div className="space-y-4">
    <FormFieldWithVisibility
      id="universityName"
      label="University name"
      placeholder="e.g. University of Dhaka"
      helper="Shown at the top of most layouts."
      value={coverData.universityName}
      onChange={(v) => onUpdateCoverData('universityName', v)}
      visibilityChecked={visibility.universityName}
      onVisibilityChange={(c) => onUpdateVisibility('universityName', c)}
    />
    <FontCustomizer label="University name" value={universityNameOverride} onFontChange={onUniversityNameFontChange} />
    <LogoUploader
      logoUrl={coverData.logoUrl}
      width={coverData.logoWidth}
      height={coverData.logoHeight}
      visible={visibility.logo}
      inputRef={logoInputRef}
      onUpload={onLogoUpload}
      onVisibilityChange={(c) => onUpdateVisibility('logo', c)}
      onSizeChange={(key, value) => onUpdateCoverData(key, value)}
    />
  </div>
);

export const DocumentSection: React.FC<
  SectionProps & {
    projectTitleOverride: FontOverride;
    onProjectTitleFontChange: (property: string, value: string) => void;
  }
> = ({ coverData, visibility, onUpdateCoverData, onUpdateVisibility, projectTitleOverride, onProjectTitleFontChange }) => (
  <div className="space-y-4">
    <div>
      <Label htmlFor="documentType" className="mb-1.5 block text-[13px] font-semibold text-foreground">
        Document type
      </Label>
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1 space-y-2">
          <Select
            value={(DOCUMENT_TYPES as readonly string[]).includes(coverData.documentType) ? coverData.documentType : ''}
            onValueChange={(value) => onUpdateCoverData('documentType', value)}
          >
            <SelectTrigger aria-label="Quick pick a document type">
              <SelectValue placeholder="Quick pick a type" />
            </SelectTrigger>
            <SelectContent>
              {DOCUMENT_TYPES.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            id="documentType"
            value={coverData.documentType}
            onChange={(e) => onUpdateCoverData('documentType', e.target.value)}
            placeholder="Or type your own, e.g. Case Study"
            aria-describedby="documentType-help"
          />
        </div>
        <VisibilityToggle
          id="show-documentType"
          label="Document type"
          visible={visibility.documentType}
          onChange={(c) => onUpdateVisibility('documentType', c)}
        />
      </div>
      <p id="documentType-help" className="mt-1.5 text-xs text-muted-foreground">
        Pick a common type or write your own.
      </p>
    </div>

    <FormFieldWithVisibility
      id="projectTitle"
      label="Project or report title"
      placeholder="What is this document about?"
      helper="Long titles shrink automatically to fit."
      multiline
      value={coverData.projectTitle}
      onChange={(v) => onUpdateCoverData('projectTitle', v)}
      visibilityChecked={visibility.projectTitle}
      onVisibilityChange={(c) => onUpdateVisibility('projectTitle', c)}
    />
    <FontCustomizer label="Project title" value={projectTitleOverride} onFontChange={onProjectTitleFontChange} />
  </div>
);

export const CourseSection: React.FC<SectionProps> = ({ coverData, visibility, onUpdateCoverData, onUpdateVisibility }) => (
  <div className="space-y-4">
    <FormFieldWithVisibility
      id="courseCode"
      label="Course code"
      placeholder="e.g. CSE 401"
      value={coverData.courseCode}
      onChange={(v) => onUpdateCoverData('courseCode', v)}
      visibilityChecked={visibility.courseCode}
      onVisibilityChange={(c) => onUpdateVisibility('courseCode', c)}
    />
    <FormFieldWithVisibility
      id="courseTitle"
      label="Course title"
      placeholder="e.g. Software Engineering"
      value={coverData.courseTitle}
      onChange={(v) => onUpdateCoverData('courseTitle', v)}
      visibilityChecked={visibility.courseTitle}
      onVisibilityChange={(c) => onUpdateVisibility('courseTitle', c)}
    />
  </div>
);

const STUDENT_FIELDS: { id: string; label: string; placeholder: string; dataKey: keyof CoverPageData['submittedBy']; visibilityKey: keyof VisibilityState }[] = [
  { id: 'by-name', label: 'Name', placeholder: 'Your full name', dataKey: 'name', visibilityKey: 'submittedByName' },
  { id: 'by-id', label: 'Student ID', placeholder: 'e.g. 2018331546', dataKey: 'id', visibilityKey: 'submittedById' },
  { id: 'by-section', label: 'Section', placeholder: 'e.g. A', dataKey: 'section', visibilityKey: 'submittedBySection' },
  { id: 'by-session', label: 'Session', placeholder: 'e.g. 2018-19', dataKey: 'session', visibilityKey: 'submittedBySession' },
  { id: 'by-program', label: 'Department or program', placeholder: 'e.g. CSE', dataKey: 'program', visibilityKey: 'submittedByProgram' },
];

export const StudentSection: React.FC<SectionProps> = ({ coverData, visibility, onUpdateCoverData, onUpdateVisibility }) => (
  <div className="space-y-4">
    {STUDENT_FIELDS.map(({ id, label, placeholder, dataKey, visibilityKey }) => (
      <FormFieldWithVisibility
        key={id}
        id={id}
        label={label}
        placeholder={placeholder}
        value={coverData.submittedBy[dataKey]}
        onChange={(v) => onUpdateCoverData(`submittedBy.${dataKey}`, v)}
        visibilityChecked={visibility[visibilityKey]}
        onVisibilityChange={(c) => onUpdateVisibility(visibilityKey, c)}
      />
    ))}
  </div>
);

const INSTRUCTOR_FIELDS: { id: string; label: string; placeholder: string; dataKey: keyof CoverPageData['submittedTo']; visibilityKey: keyof VisibilityState }[] = [
  { id: 'to-name', label: 'Name', placeholder: 'e.g. Dr. Jane Doe', dataKey: 'name', visibilityKey: 'submittedToName' },
  { id: 'to-designation', label: 'Designation', placeholder: 'e.g. Associate Professor', dataKey: 'designation', visibilityKey: 'submittedToDesignation' },
  { id: 'to-department', label: 'Department', placeholder: 'e.g. Department of CSE', dataKey: 'department', visibilityKey: 'submittedToDepartment' },
  { id: 'to-university', label: 'University', placeholder: 'e.g. University of Dhaka', dataKey: 'university', visibilityKey: 'submittedToUniversity' },
];

export const InstructorSection: React.FC<SectionProps> = ({ coverData, visibility, onUpdateCoverData, onUpdateVisibility }) => (
  <div className="space-y-4">
    {INSTRUCTOR_FIELDS.map(({ id, label, placeholder, dataKey, visibilityKey }) => (
      <FormFieldWithVisibility
        key={id}
        id={id}
        label={label}
        placeholder={placeholder}
        value={coverData.submittedTo[dataKey]}
        onChange={(v) => onUpdateCoverData(`submittedTo.${dataKey}`, v)}
        visibilityChecked={visibility[visibilityKey]}
        onVisibilityChange={(c) => onUpdateVisibility(visibilityKey, c)}
      />
    ))}
  </div>
);

export const DateSection: React.FC<
  SectionProps & { showSubmissionDateBorder: boolean; onSubmissionDateBorderChange: (value: boolean) => void }
> = ({ coverData, visibility, onUpdateCoverData, onUpdateVisibility, showSubmissionDateBorder, onSubmissionDateBorderChange }) => (
  <div className="space-y-4">
    <FormFieldWithVisibility
      id="submissionDate"
      label="Submission date"
      placeholder="dd/mm/yyyy"
      helper="Use the calendar, or type any text such as 12 May 2027."
      value={coverData.submissionDate}
      onChange={(v) => onUpdateCoverData('submissionDate', v)}
      visibilityChecked={visibility.submissionDate}
      onVisibilityChange={(c) => onUpdateVisibility('submissionDate', c)}
      adornment={<DatePickerButton value={coverData.submissionDate} onPick={(v) => onUpdateCoverData('submissionDate', v)} />}
    />
    <div className="flex items-center justify-between gap-3 rounded-md border bg-muted/40 px-3 py-2.5">
      <Label htmlFor="show-submission-date-border" className="text-sm font-semibold text-foreground">
        Rule above the date
        <span className="block text-xs font-normal text-muted-foreground">Adds a border line above the submission date.</span>
      </Label>
      <Switch id="show-submission-date-border" checked={showSubmissionDateBorder} onCheckedChange={onSubmissionDateBorderChange} />
    </div>
  </div>
);
