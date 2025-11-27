// src/app/features/classes/class-manage/class-manage.component.ts

import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ClassService } from '../../../core/services/class.service';
import { SchoolClass, formatDays, formatTimeRange } from '../../../core/models/school-class';

@Component({
  selector: 'app-class-manage',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './class-manage.component.html',
  styleUrl: './class-manage.component.scss'
})
export class ClassManageComponent implements OnInit {
  schoolClass: SchoolClass | null = null;
  loading = false;
  error: string | null = null;
  successMessage: string | null = null;

  // Form fields
  teacherCode = '';
  studentCode = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private classService: ClassService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const code = this.route.snapshot.params['code'];
    this.loadClassDetails(code);
  }

  loadClassDetails(code: string) {
    this.loading = true;
    this.error = null;

    this.classService.getByCode(code).subscribe({
      next: (schoolClass) => {
        this.schoolClass = schoolClass;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.error = 'Error al cargar los detalles de la clase';
        console.error(err);
        this.loading = false;
      }
    });
  }

  assignTeacher() {
    if (!this.teacherCode.trim()) {
      this.showError('Por favor ingrese el código del profesor');
      return;
    }

    if (!this.schoolClass) return;

    this.loading = true;
    this.classService.assignTeacher(this.schoolClass.code, this.teacherCode).subscribe({
      next: () => {
        this.showSuccess('Profesor asignado exitosamente');
        this.teacherCode = '';
        this.loadClassDetails(this.schoolClass!.code);
      },
      error: (err) => {
        this.showError('Error al asignar profesor: ' + (err.error?.message || 'Error desconocido'));
        this.loading = false;
      }
    });
  }

  enrollStudent() {
    if (!this.studentCode.trim()) {
      this.showError('Por favor ingrese el código del estudiante');
      return;
    }

    if (!this.schoolClass) return;

    this.loading = true;
    this.classService.enrollStudent({
      classCode: this.schoolClass.code,
      studentCode: this.studentCode
    }).subscribe({
      next: () => {
        this.showSuccess('Estudiante inscrito exitosamente');
        this.studentCode = '';
        this.loading = false;
      },
      error: (err) => {
        this.showError('Error al inscribir estudiante: ' + (err.error?.message || 'Error desconocido'));
        this.loading = false;
      }
    });
  }

  unenrollStudent(studentCode: string) {
    if (!this.schoolClass) return;
    
    if (!confirm('¿Está seguro de que desea desinscribir este estudiante?')) {
      return;
    }

    this.loading = true;
    this.classService.unenroll(studentCode, this.schoolClass.code).subscribe({
      next: () => {
        this.showSuccess('Estudiante desinscrito exitosamente');
        this.loading = false;
      },
      error: (err) => {
        this.showError('Error al desinscribir estudiante: ' + (err.error?.message || 'Error desconocido'));
        this.loading = false;
      }
    });
  }

  private showSuccess(message: string) {
    this.successMessage = message;
    this.error = null;
    setTimeout(() => this.successMessage = null, 5000);
  }

  private showError(message: string) {
    this.error = message;
    this.successMessage = null;
    setTimeout(() => this.error = null, 5000);
  }

  // Helper methods
  formatDays(days: number[]): string {
    return formatDays(days);
  }

  formatTimeRange(startTime: string, endTime: string): string {
    return formatTimeRange(startTime, endTime);
  }

  hasTeacher(): boolean {
    return this.schoolClass?.teacherCode !== null;
  }
}