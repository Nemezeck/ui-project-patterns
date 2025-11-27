export interface SchoolClass {
  code: string;
  name: string;
  classroom: string;
  startTime: string;  // "09:00:00"
  endTime: string;    // "11:00:00"
  days: number[];     // [1, 3, 5] for Monday, Wednesday, Friday
  teacherCode: string | null;
  teacherName: string | null;
}

export interface CreateClassRequest {
  code: string;
  name: string;
  classroom: string;
  startTime: string;
  days: number[];
  teacherCode?: string;
}

export interface EnrollStudentRequest {
  studentCode: string;
  classCode: string;
}

// Helper functions
export function formatDays(days: number[]): string {
  const dayNames = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'];
  return days.map(day => dayNames[day - 1]).join(', ');
}

export function formatTime(time: string): string {
  // "09:00:00" -> "9:00 AM"
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
}

export function formatTimeRange(startTime: string, endTime: string): string {
  return `${formatTime(startTime)} - ${formatTime(endTime)}`;
}