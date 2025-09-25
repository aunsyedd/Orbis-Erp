import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-teams',
  templateUrl: './teams.component.html',
  styleUrls: ['./teams.component.css'],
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
export class TeamsComponent implements OnInit {
  currentYear: number = new Date().getFullYear();
  loading: boolean = true;

  displayedColumns: string[] = ['id', 'name', 'role','skills']; // ✅ only real columns
  dataSource = new MatTableDataSource<any>([]);

projects = [
  {
    id: 1,
    name: 'Afshal Athar',
    role: 'Chief Executive Officer (CEO)',
    skills: ['Leadership | Strategy | Decision Making']
  },
  {
    id: 2,
    name: 'Hamza Ghulam Rasool',
    role: 'Frontend Executive',
    skills: ['Angular | TypeScript | HTML | CSS | Bootstrap']
  },
  {
    id: 3,
    name: 'Bilal Kareem',
    role: 'Frontend Developer',
    skills: ['Angular | JavaScript | Responsive Design | UI/UX']
  },
  {
    id: 4,
    name: 'Rana Umer Ali',
    role: 'Product Specialist',
    skills: ['Product Management | Market Analysis | Communication']
  },{
    id: 5,
    name: 'Rizwan Khaleel',
    role: 'Internee',
    skills: ['Angular | TypeScript | Problem Solving | Teamwork']
},
{
    id: 6,
    name: 'Syed Aun Muhammad',
    role: 'Internee',
    skills: ['Angular | TypeScript | Problem Solving | Teamwork']
},
];


  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit() {
    this.dataSource.data = this.projects;
    setTimeout(() => (this.loading = false), 2000);
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
}
