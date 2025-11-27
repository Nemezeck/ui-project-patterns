import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TeacherService } from '../../../core/services/teacher.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-teacher-list',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './teacher-list.component.html',
  styleUrl: './teacher-list.component.scss',
})
export class TeacherListComponent {
  teachers: any[] = [];
  loading = false;

  constructor(private teacherService: TeacherService) {}

  ngOnInit() {
    this.loading = true;
    this.teacherService.getAll().subscribe({
      next: res => {
        this.teachers = res;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }
}
