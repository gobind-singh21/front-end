import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';                // <-- IMPORT
import { ActivatedRoute, Router, RouterLink } from '@angular/router'; // <-- IMPORT RouterLink
import { FormsModule } from '@angular/forms';                  // <-- IMPORT
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-employee-form',
  standalone: true,                                  // <-- ADD
  imports: [CommonModule, FormsModule, RouterLink],  // <-- ADD
  templateUrl: './employee-form.html',
  styleUrls: ['./employee-form.css']
})
export class EmployeeFormComponent implements OnInit {

  employee: Employee = { name: '', role: '', location: '' };
  isEditMode = false;

  constructor(
    private employeeService: EmployeeService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.employeeService.getEmployeeById(+id).subscribe(data => {
        this.employee = data;
      });
    }
  }

  saveEmployee(): void {
    if (this.isEditMode) {
      this.employeeService.updateEmployee(this.employee.id!, this.employee).subscribe(() => {
        this.router.navigate(['/employees']);
      });
    } else {
      this.employeeService.createEmployee(this.employee).subscribe(() => {
        this.router.navigate(['/employees']);
      });
    }
  }
}