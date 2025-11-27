import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ClassService } from '../../../core/services/class.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { formatDays, formatTimeRange, SchoolClass } from '../../../core/models/school-class';

@Component({
  selector: 'app-class-detail',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './class-detail.component.html',
  styleUrl: './class-detail.component.scss',
})
export class ClassDetailComponent implements OnInit{
  schoolClass: SchoolClass | null = null;
  loading = false;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private classService: ClassService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    // Subscribe to route params changes instead of using snapshot
    this.route.params.subscribe(params => {
      const code = params['code'];
      console.log('Route params changed, code:', code);
      if (code) {
        this.loadClassDetails(code);
      }
    });
  }

  loadClassDetails(code: string) {
    console.log('1. Starting loadClassDetails for code:', code);
    console.log('2. Setting loading = true');
    
    this.loading = true;
    this.error = null;
    this.schoolClass = null;

    console.log('3. Calling classService.getByCode');
    
    this.classService.getByCode(code).subscribe({
      next: (schoolClass) => {
        console.log('4. SUCCESS - Data received:', schoolClass);
        console.log('5. Setting schoolClass and loading = false');
        
        this.schoolClass = schoolClass;
        this.cdr.markForCheck();
        this.loading = false;
        
        
        console.log('6. Final state - loading:', this.loading, 'schoolClass:', this.schoolClass);
      },
      error: (err) => {
        console.error('4. ERROR - Failed to load:', err);
        this.error = 'Error al cargar los detalles de la clase';
        this.loading = false;
        console.log('6. Final state - loading:', this.loading, 'error:', this.error);
      }
    });
    
    console.log('3b. Subscribe called, waiting for response...');
  }

  // Helper methods for template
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

  hasTeacher(): boolean {
    return this.schoolClass?.teacherCode !== null;
  }

}


