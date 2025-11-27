

export interface Student {
  code: string;
  name: string;
  currentYear: number;
}

export interface StudentSchedule {
  scheduleId: number;
  className: string;
  classCode: string;
  classroom: string;
  startTime: string;
  endTime: string;
  days: number[];
  teacherName: string;
  enrollmentDate: string;  // ISO date string
}