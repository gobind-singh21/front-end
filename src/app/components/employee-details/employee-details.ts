import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';          // <-- IMPORT
import { ActivatedRoute, RouterLink } from '@angular/router'; // <-- IMPORT RouterLink
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-employee-details',
  standalone: true,                              // <-- ADD
  imports: [CommonModule, RouterLink],           // <-- ADD
  templateUrl: './employee-details.html',
  styleUrls: ['./employee-details.css']
})
export class EmployeeDetailsComponent implements OnInit {

  employee: Employee | undefined;

  constructor(
    private route: ActivatedRoute,
    private employeeService: EmployeeService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.employeeService.getEmployeeById(+id).subscribe(data => {
        this.employee = data;
      });
    }
  }
}