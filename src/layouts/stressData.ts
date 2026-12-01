import type { CoverPageData } from '@/types/cover-page';
import { DEFAULT_COVER_DATA } from '@/constants/cover-page';

/**
 * Worst-case but realistic content used by `?render=1&stress=1` and scripts/check-layout-overflow.mjs:
 * long university and project names, a long custom document type and long person details.
 */
export const STRESS_COVER_DATA: CoverPageData = {
  ...DEFAULT_COVER_DATA,
  universityName: 'Bangladesh University of Engineering, Science and Technology (BUEST), Dhaka',
  documentType: 'Industrial Attachment and Final Year Design Project Report',
  courseCode: 'CSE 4102 / EEE 4101',
  courseTitle: 'Computer Networks and Distributed Systems Laboratory',
  projectTitle:
    'Design, Implementation and Performance Evaluation of a Scalable Cloud-Based University Management System with Real-Time Analytics and Mobile Access',
  submittedBy: {
    name: 'Mohammad Abdullah Al Mamun Chowdhury',
    id: '2018331546-2019441872',
    section: 'A (Evening)',
    session: '2018-2019 (Spring)',
    program: 'Computer Science and Engineering',
  },
  submittedTo: {
    name: 'Dr. Mohammad Tanjilur Rahman Siddiqui',
    designation: 'Associate Professor and Head of Department',
    department: 'Department of Computer Science and Engineering',
    university: 'Bangladesh University of Engineering, Science and Technology',
  },
  submissionDate: '28 December 2026',
};
