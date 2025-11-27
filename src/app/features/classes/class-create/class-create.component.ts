import { Component } from '@angular/core';
import { ClassService } from '../../../core/services/class.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-class-create',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './class-create.component.html',
  styleUrl: './class-create.component.scss',
})
export class ClassCreateComponent {

  // Options for checkboxes
  days = [
    { value: 1, label: 'Lunes' },
    { value: 2, label: 'Martes' },
    { value: 3, label: 'Miércoles' },
    { value: 4, label: 'Jueves' },
    { value: 5, label: 'Viernes' }
  ];

  timeOptions = [
  { value: '06:00:00', label: '6:00 AM' },
  { value: '07:00:00', label: '7:00 AM' },
  { value: '08:00:00', label: '8:00 AM' },
  { value: '09:00:00', label: '9:00 AM' },
  { value: '10:00:00', label: '10:00 AM' },
  { value: '11:00:00', label: '11:00 AM' },
  { value: '12:00:00', label: '12:00 PM' },
  { value: '13:00:00', label: '1:00 PM' },
  { value: '14:00:00', label: '2:00 PM' },
  { value: '15:00:00', label: '3:00 PM' },
  { value: '16:00:00', label: '4:00 PM' },
  { value: '17:00:00', label: '5:00 PM' },
  { value: '18:00:00', label: '6:00 PM' }
];

  // Form model
  form = {
    code: '',
    name: '',
    classRoom: '',
    startTime: '',
    days: [] as number[],
    teacherCode: ''
  };

  constructor(
    private classService: ClassService,
    private router: Router
  ) {}

  toggleDay(day: number, event: Event) {
    const checked = (event.target as HTMLInputElement).checked;

    if (checked) {
      // Add the day
      if (!this.form.days.includes(day)) {
        this.form.days.push(day);
      }
    } else {
      // Remove the day
      this.form.days = this.form.days.filter(d => d !== day);
    }

    console.log("Selected days:", this.form.days);
  }

  create() {
    if (!this.form.code || !this.form.name || !this.form.startTime) {
      alert('Por favor completa todos los campos obligatorios.');
      return;
    }

    const request = {
      code: this.form.code,
      name: this.form.name,
      classroom: this.form.classRoom,
      startTime: this.form.startTime, // backend expects HH:mm:ss
      days: this.form.days,
      teacherCode: this.form.teacherCode || null
    };

    this.classService.create(request).subscribe({
      next: () => {
        alert('Clase creada correctamente');
        this.router.navigate(['/classes']);
      },
      error: err => {
        console.error(err);
        alert('No se pudo crear la clase');
      }
    });
  }
}
