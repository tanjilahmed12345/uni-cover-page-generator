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

/**
 * Bengali in every text field, for `?render=1&sample=bn`, the Bengali-safety test and manual checks.
 * Contains conjuncts, vowel signs and Bengali digits, which letter-spacing and uppercase break.
 */
export const BENGALI_COVER_DATA: CoverPageData = {
  ...DEFAULT_COVER_DATA,
  universityName: 'বাংলাদেশ প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয়, ঢাকা',
  documentType: 'শিল্প সংযুক্তি ও চূড়ান্ত বর্ষ প্রকল্প প্রতিবেদন',
  courseCode: 'সিএসই ৪১০২',
  courseTitle: 'কম্পিউটার নেটওয়ার্ক ও বিতরণকৃত সিস্টেম ল্যাবরেটরি',
  projectTitle: 'ক্লাউড-ভিত্তিক বিশ্ববিদ্যালয় ব্যবস্থাপনা পদ্ধতির নকশা, বাস্তবায়ন ও কর্মক্ষমতা মূল্যায়ন',
  submittedBy: {
    name: 'মোহাম্মদ আব্দুল্লাহ আল মামুন চৌধুরী',
    id: '২০১৮৩৩১৫৪৬',
    section: 'ক (সন্ধ্যা)',
    session: '২০১৮-২০১৯ (বসন্ত)',
    program: 'কম্পিউটার বিজ্ঞান ও প্রকৌশল',
  },
  submittedTo: {
    name: 'ড. মোহাম্মদ তানজিলুর রহমান সিদ্দিকী',
    designation: 'সহযোগী অধ্যাপক ও বিভাগীয় প্রধান',
    department: 'কম্পিউটার বিজ্ঞান ও প্রকৌশল বিভাগ',
    university: 'বাংলাদেশ প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয়',
  },
  submissionDate: '২৮ ডিসেম্বর ২০২৬',
};
