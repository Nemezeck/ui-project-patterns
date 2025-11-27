import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { StudentService } from '../../../core/services/student.service';
import { Student } from '../../../core/models/student';
import { formatDays, formatTimeRange } from '../../../core/models/school-class';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-detail.component',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './student-detail.component.html',
  styleUrl: './student-detail.component.scss',
})
export class StudentDetailComponent implements OnInit{
  student: any | null = null;
  schedule: any;
  loading = false;
  error: string | null = null;

constructor(
  private route: ActivatedRoute,
  private studentService: StudentService,
  private cdr: ChangeDetectorRef
) {}

ngOnInit(): void {
  this.route.params.subscribe(params => {
    const code = params['code'];
    console.log('Param code:', code);

    if (code) {
      this.loadStudentDetails(code);
    }
  });
}

loadStudentDetails(code: string) {
  console.log('Loading student:', code);

  this.loading = true;
  this.error = '';
  this.student = null;

  this.studentService.getByCode(code).subscribe({
    next: (student) => {
      console.log('Student loaded:', student);

      this.student = student;

      // Now load schedule
      this.loadStudentSchedule(code);
    },
    error: (err) => {
      console.error('Error loading student:', err);
      this.error = 'Error loading student';
      this.loading = false;
      this.cdr.markForCheck();
    }
  });
}

loadStudentSchedule(code: string) {
  console.log('Loading schedule for:', code);

  this.studentService.getSchedule(code).subscribe({
    next: (schedule) => {
      console.log('Schedule loaded:', schedule);

      this.schedule = schedule;
      this.loading = false;

      this.cdr.markForCheck();
    },
    error: (err) => {
      console.error('Error loading schedule:', err);
      this.error = 'Error loading schedule';
      this.loading = false;
      this.cdr.markForCheck();
    }
  });
}

// Helpers
formatDays(days: number[]): string {
  return formatDays(days);
}

formatTimeRange(startTime: string, endTime: string): string {
  return formatTimeRange(startTime, endTime);
}

getDaysList(days: number[]): string[] {
  const dayNames = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
  return days.map(day => dayNames[day - 1]);
}

hours = Array.from({ length: 13 }, (_, i) => i + 7); 
// 7:00 → 19:00 (you can customize)

/** Convert HH:mm:ss → number */
private parseHour(time: string): number {
  return parseInt(time.split(":")[0], 10);
}

/** Event vertical position (%) */
getEventTop(startTime: string): number {
  const hour = this.parseHour(startTime);
  return (hour - 7) * (100 / this.hours.length);
}

/** Event height (%) */
getEventHeight(start: string, end: string): number {
  const h1 = this.parseHour(start);
  const h2 = this.parseHour(end);
  const duration = h2 - h1;
  return duration * (100 / this.hours.length);
}

days = ['Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes']; // for example

getClassesForDay(day: number) {
  return this.schedule.filter((s: { days: number[] }) => 
    s.days.includes(day)
  );
}
}
