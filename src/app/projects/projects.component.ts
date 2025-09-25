import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import Swal from 'sweetalert2';
import { trigger, transition, style, animate } from '@angular/animations';
import { ProjectsService } from '../services/projects.service'; // 👈 import service

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css'],
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('500ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ]),
      transition(':leave', [
        animate('400ms ease-in', style({ opacity: 0, transform: 'translateY(-20px)' }))
      ])
    ])
  ]
})
export class ProjectsComponent implements OnInit {
  currentYear: number = new Date().getFullYear();
  loading: boolean = true;
  hoveredRow: any = null;

  managers: string[] = ['Afshal', 'Hamza', 'Bilal', 'Umer', 'Syed Aun', 'Rizwan', 'Ammad'];
  statuses: string[] = ['Pending', 'In Progress', 'Completed', 'On Hold'];

  newProject: any = {
    name: '',
    manager: '',
    status: ''
  };

  displayedColumns: string[] = ['id', 'name', 'manager', 'status', 'actions'];
  dataSource = new MatTableDataSource<any>([]);
  projects: any[] = []; // 👈 initially empty, will come from JSON

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private projectsService: ProjectsService) {}

  ngOnInit() {
    this.loadProjects();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

 // Load projects
loadProjects() {
  this.projectsService.getProjects().subscribe(data => {
    this.projects = data;   // API returns array directly
    this.dataSource.data = this.projects;
    setTimeout(() => this.loading = false, 2000);
  });
}

// Add project
addProject() {
  if (this.newProject.name.trim() && this.newProject.manager && this.newProject.status) {
    this.newProject.id = (this.projects.length + 1).toString();
    this.projectsService.addProject(this.newProject).subscribe(project => {
      this.projects = [...this.projects, project];
      this.refreshTable();
      this.newProject = { id:'', name: '', manager: '', status: '' };
    });
    Swal.fire({
  title: "The data is saved",
  icon: "success"
});
  } else {
    Swal.fire({
  title: "Please fill all the fields",
  icon: "error"
});
  }
}

// ✅ Edit project with SweetAlert2 & styled dropdowns
editProject(project: any): void {
  Swal.fire({
    title: '✏️ Edit Project',
    html: `
      <style>
        .swal2-input, .swal2-select {
          width: 90% !important;
          padding: 10px;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-size: 14px;
          margin: 8px auto;
          display: block;
          transition: all 0.2s ease-in-out;
        }
        .swal2-input:focus, .swal2-select:focus {
          border-color: #3f51b5;
          box-shadow: 0 0 6px rgba(63, 81, 181, 0.5);
            font-size: 14px;
          outline: none;
        }
      </style>

      <input id="swal-input1" class="swal2-input" placeholder="Project Name" value="${project.name}">

      <select id="swal-input2" class="swal2-select">
        ${this.managers.map(m =>
          `<option value="${m}" ${m === project.manager ? 'selected' : ''}>${m}</option>`
        ).join('')}
      </select>

      <select id="swal-input3" class="swal2-select">
        ${this.statuses.map(s =>
          `<option value="${s}" ${s === project.status ? 'selected' : ''}>${s}</option>`
        ).join('')}
      </select>
    `,
    focusConfirm: false,
    showCancelButton: true,
    confirmButtonText: '💾 Update',
    cancelButtonText: '❌ Cancel',
    confirmButtonColor: '#3f51b5',
    cancelButtonColor: '#d33',
    preConfirm: () => {
      const newName = (document.getElementById('swal-input1') as HTMLInputElement).value;
      const newManager = (document.getElementById('swal-input2') as HTMLSelectElement).value;
      const newStatus = (document.getElementById('swal-input3') as HTMLSelectElement).value;

      if (!newName || !newManager || !newStatus) {
        Swal.showValidationMessage('⚠️ All fields are required');
        return null;
      }
      return { newName, newManager, newStatus };
    }
  }).then((result) => {
    if (result.isConfirmed && result.value) {
      const { newName, newManager, newStatus } = result.value;
      const updated = { ...project, name: newName, manager: newManager, status: newStatus };

      this.projectsService.updateProject(project.id, updated).subscribe(() => {
        this.projects = this.projects.map(p => p.id === project.id ? updated : p);
        this.refreshTable();

        Swal.fire({
          title: '✅ Updated!',
          text: 'Project details have been updated successfully.',
          icon: 'success',
          confirmButtonColor: '#3f51b5'
        });
      });
    }
  });
}



// ✅ Delete project with SweetAlert confirmation
deleteProject(id: number): void {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
  }).then((result) => {
    if (result.isConfirmed) {
      this.projectsService.deleteProject(id).subscribe(() => {
        this.projects = this.projects.filter(p => p.id !== id);
        this.refreshTable();

        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success"
        });
      });
    }
  });
}

  // 🔄 Refresh Table
  refreshTable() {
    this.dataSource.data = [...this.projects];
  }
}
