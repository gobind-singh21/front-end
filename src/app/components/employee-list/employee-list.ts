import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';      // <-- IMPORT
import { Router, RouterLink } from '@angular/router'; // <-- IMPORT RouterLink
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-employee-list',
  standalone: true,                          // <-- ADD
  imports: [CommonModule, RouterLink],       // <-- ADD
  templateUrl: './employee-list.html',
  styleUrls: ['./employee-list.css']
})
export class EmployeeListComponent implements OnInit {

  employees: Employee[] = [];

  constructor(private employeeService: EmployeeService, private router: Router) { }

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.employeeService.getAllEmployees().subscribe(data => {
      this.employees = data;
    });
  }

  deleteEmployee(id: number | undefined): void {
    if (id) {
      this.employeeService.deleteEmployee(id).subscribe(() => {
        this.loadEmployees();
      });
    }
  }

  editEmployee(id: number | undefined): void {
    if (id) {
      this.router.navigate(['/employees/edit', id]);
    }
  }

  viewEmployee(id: number | undefined): void {
    if (id) {
      this.router.navigate(['/employees', id]);
    }
  }
}