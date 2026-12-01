import React from 'react';
import { BookOpen, CalendarDays, FileText, GraduationCap, School, UserRound, Wand2, type LucideIcon } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import type { CoverPageData, VisibilityState } from '@/types/cover-page';
import type { FontOverride } from '@/layouts/types';
import ResetAllButton from './ResetAllButton';
import {
  CourseSection,
  DateSection,
  DocumentSection,
  InstructorSection,
  StudentSection,
  UniversitySection,
} from './FormSections';

interface EditorFormProps {
  coverData: CoverPageData;
  visibility: VisibilityState;
  logoInputRef: React.RefObject<HTMLInputElement>;
  onUpdateCoverData: (path: string, value: string | number | boolean) => void;
  onUpdateVisibility: (key: keyof VisibilityState, value: boolean) => void;
  onLogoUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  overrides: { universityName: FontOverride; projectTitle: FontOverride };
  onUniversityNameFontChange: (property: string, value: string) => void;
  onProjectTitleFontChange: (property: string, value: string) => void;
  showSubmissionDateBorder: boolean;
  onSubmissionDateBorderChange: (value: boolean) => void;
  onLoadSample: () => void;
  onResetAll: () => void;
}

/** Which visibility flags belong to each section (to show "2 hidden" next to the title). */
const SECTION_FLAGS: Record<string, (keyof VisibilityState)[]> = {
  university: ['universityName', 'logo'],
  document: ['documentType', 'projectTitle'],
  course: ['courseCode', 'courseTitle'],
  student: ['submittedByName', 'submittedById', 'submittedBySection', 'submittedBySession', 'submittedByProgram'],
  instructor: ['submittedToName', 'submittedToDesignation', 'submittedToDepartment', 'submittedToUniversity'],
  date: ['submissionDate'],
};

const EditorForm: React.FC<EditorFormProps> = (props) => {
  const { coverData, visibility, onLoadSample, onResetAll } = props;
  const shared = {
    coverData,
    visibility,
    onUpdateCoverData: props.onUpdateCoverData,
    onUpdateVisibility: props.onUpdateVisibility,
  };

  const sections: { id: string; title: string; icon: LucideIcon; summary: string; body: React.ReactNode }[] = [
    {
      id: 'university',
      title: 'University & Logo',
      icon: School,
      summary: coverData.universityName,
      body: (
        <UniversitySection
          {...shared}
          logoInputRef={props.logoInputRef}
          onLogoUpload={props.onLogoUpload}
          universityNameOverride={props.overrides.universityName}
          onUniversityNameFontChange={props.onUniversityNameFontChange}
        />
      ),
    },
    {
      id: 'document',
      title: 'Document',
      icon: FileText,
      summary: [coverData.documentType, coverData.projectTitle].filter(Boolean).join(' - '),
      body: (
        <DocumentSection
          {...shared}
          projectTitleOverride={props.overrides.projectTitle}
          onProjectTitleFontChange={props.onProjectTitleFontChange}
        />
      ),
    },
    {
      id: 'course',
      title: 'Course',
      icon: BookOpen,
      summary: [coverData.courseCode, coverData.courseTitle].filter(Boolean).join(' - '),
      body: <CourseSection {...shared} />,
    },
    {
      id: 'student',
      title: 'Student',
      icon: GraduationCap,
      summary: coverData.submittedBy.name,
      body: <StudentSection {...shared} />,
    },
    {
      id: 'instructor',
      title: 'Instructor',
      icon: UserRound,
      summary: coverData.submittedTo.name,
      body: <InstructorSection {...shared} />,
    },
    {
      id: 'date',
      title: 'Date',
      icon: CalendarDays,
      summary: coverData.submissionDate,
      body: (
        <DateSection
          {...shared}
          showSubmissionDateBorder={props.showSubmissionDateBorder}
          onSubmissionDateBorderChange={props.onSubmissionDateBorderChange}
        />
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-bold tracking-tight text-foreground">Your details</h2>
        <div className="flex items-center gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onLoadSample}>
            <Wand2 className="h-4 w-4" aria-hidden="true" />
            Load sample data
          </Button>
          <ResetAllButton onConfirm={onResetAll} />
        </div>
      </div>

      <Accordion type="multiple" defaultValue={['university', 'document']} className="space-y-2.5">
        {sections.map(({ id, title, icon: Icon, summary, body }) => {
          const hidden = SECTION_FLAGS[id].filter((k) => !visibility[k]).length;
          return (
            <AccordionItem key={id} value={id} className="rounded-xl border bg-card shadow-soft">
              <AccordionTrigger className="min-w-0 rounded-xl px-3.5 py-3 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <span className="flex min-w-0 flex-1 items-center gap-3 text-left">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      {title}
                      {hidden > 0 && (
                        <span className="rounded-full bg-secondary px-1.5 py-0.5 text-[10px] font-semibold text-secondary-foreground">
                          {hidden} hidden
                        </span>
                      )}
                    </span>
                    {summary && <span className="block truncate text-xs font-normal text-muted-foreground">{summary}</span>}
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-3.5 pb-4 pt-1">{body}</AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
};

export default EditorForm;
