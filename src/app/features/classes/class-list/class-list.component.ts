import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ClassService } from '../../../core/services/class.service';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { formatDays, formatTimeRange, SchoolClass } from '../../../core/models/school-class';

@Component({
  selector: 'app-class-list',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './class-list.component.html',
  styleUrl: './class-list.component.scss',
})
export class ClassListComponent implements OnInit{
  classes: SchoolClass[] = [];
  filteredClasses: SchoolClass[] = [];
  loading = false;
  error: string | null = null;
  
  // Filters
  searchTerm = '';
  filterBy: 'all' | 'assigned' | 'unassigned' | 'morning' | 'mwf' = 'all';

  constructor(private classService: ClassService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadClasses();
  }

  loadClasses() {
    this.loading = true;
    this.error = null;

    // Always fetch all classes from backend
    this.classService.getAll().subscribe({
      next: (classes) => {
        this.classes = classes;
        this.applyFilters();
        this.cdr.markForCheck();
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar las clases';
        console.error(err);
        this.loading = false;
      }
    });
  }

  applyFilters() {
    let filtered = [...this.classes];

    // Apply filter by type
    switch (this.filterBy) {
      case 'assigned':
        filtered = filtered.filter(c => c.teacherCode !== null);
        break;
      case 'unassigned':
        filtered = filtered.filter(c => c.teacherCode === null);
        break;
      case 'morning':
        // Morning classes: 8:00 AM - 12:00 PM
        filtered = filtered.filter(c => {
          const hour = parseInt(c.startTime.split(':')[0]);
          return hour >= 8 && hour < 12;
        });
        break;
      case 'mwf':
        // Monday (1), Wednesday (3), Friday (5)
        filtered = filtered.filter(c => 
          c.days.includes(1) || c.days.includes(3) || c.days.includes(5)
        );
        break;
    }

    // Apply search filter
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(c => 
        c.code.toLowerCase().includes(term) ||
        c.name.toLowerCase().includes(term) ||
        c.classroom.toLowerCase().includes(term) ||
        (c.teacherName && c.teacherName.toLowerCase().includes(term))
      );
    }

    this.filteredClasses = filtered;
  }

  onSearchChange() {
    this.applyFilters();
  }

  onFilterChange() {
    this.applyFilters();  // Just re-filter existing data
  }

  // Helper methods for template
  formatDays(days: number[]): string {
    return formatDays(days);
  }

  formatTimeRange(startTime: string, endTime: string): string {
    return formatTimeRange(startTime, endTime);
  }

  hasTeacher(schoolClass: SchoolClass): boolean {
    return schoolClass.teacherCode !== null;
  }

  getTeacherDisplay(schoolClass: SchoolClass): string {
    return schoolClass.teacherName || 'Sin profesor';
  }

  // TrackBy function for better performance
  trackByCode(index: number, item: SchoolClass): string {
    return item.code;
  }
}
