import { ChangeDetectorRef, Component } from '@angular/core';
import { StudentService } from '../../../core/services/student.service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Student } from '../../../core/models/student';

@Component({
  selector: 'app-student-list',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './student-list.component.html',
  styleUrl: './student-list.component.scss',
})
export class StudentListComponent {
  code!: string;
  students: any[] = [];
  filteredStudents: any[] = [];
  schedule: any[] = [];
  loading = false;
  error: string | null = null;
  searchTerm = '';

  constructor(
    private route: ActivatedRoute,
    private studentService: StudentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.code = this.route.snapshot.paramMap.get('code')!;
    this.loadStudents();
  }

  loadStudents() {
    this.loading = true;
    this.error = null;
    // Fetch student info
    this.studentService.getAll().subscribe({
      next: res => {
        this.students = res;
        this.applyFilters();
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => this.error = 'Error loading student'
    });

  }
  applyFilters(){
    let filtered = [...this.students];
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(c => 
        c.code.toLowerCase().includes(term) ||
        c.name.toLowerCase().includes(term) 
      );
    }

    this.filteredStudents = filtered;
  }

  onSearchChange() {
    this.applyFilters();
  }

  trackByCode(index: number, item: Student): string {
      return item.code;
  }
}
