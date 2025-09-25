import { Component } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ChartData, ChartOptions } from 'chart.js';


@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
currentYear: number = new Date().getFullYear();
    loading: boolean = true; // ✅ loader flag

  ngOnInit() {
    // Simulate API/data fetch delay
    setTimeout(() => {
      this.loading = false;
    }, 2000); // 2s loader
  }

  trafficSalesLabels: string[] = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sep'];


  trafficSalesData: ChartData<'bar'> = {
    labels: this.trafficSalesLabels,
    datasets: [
      {
        data: [120, 150, 180, 90, 200 , 150 , 130 , 150 , 140],
        label: 'Traffic',
        backgroundColor: 'rgba(184, 184, 184, 0.8)', // white
        borderColor: '#ccc',
        borderWidth: 2
      },
      {
        data: [80, 100, 140, 60, 170 , 123 , 145 , 130 , 170],
        label: 'Sales',
        backgroundColor: 'rgba(128, 128, 128, 0.8)', // grey
        borderColor: '#fff',
        borderWidth: 2
      }
    ]
  };



 sessionsLabels: string[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
 sessionsData: ChartData<'line'> =
 {
  labels: this.sessionsLabels, datasets:
   [ {

    data: [50, 75, 60, 90, 120], label: 'Sessions'

    }
  ] };

chartOptions = {
	  animationEnabled: true,

	  subtitles: [{
		  text: "Median hours/week"
	  }],
	  data: [{
		  type: "pie", //change type to column, line, area, doughnut, etc
		  indexLabel: "{name}: {y}%",
		  dataPoints: [
		  	{ name: "Overhead", y: 9.1 },
		  	{ name: "Problem Solving", y: 3.7 },
		  	{ name: "Debugging", y: 36.4 },
		  	{ name: "Writing Code", y: 30.7 },
		  	{ name: "Firefighting", y: 20.1 }
		  ]
	  }]
	}
    // New 7 Days Traffic Chart
  traffic7DaysLabels: string[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  traffic7DaysData: ChartData<'line'> = {
    labels: this.traffic7DaysLabels,
    datasets: [
      {
        data: [120, 150, 180, 140, 200, 170, 190], // Example traffic values
        label: 'Traffic (7 Days)',
        borderColor: 'white',
        backgroundColor: 'rgba(128,128,128,0.5)', // grey fill
        pointBackgroundColor: 'white',
        pointBorderColor: 'grey',
        fill: true,
        tension: 0.4
      }
    ]
  };
   // Traffic (7 days)
  trafficChartData: ChartData<'line'> = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        data: [10, 30, 50, 40, 60, 55, 70],
        borderColor: '#4f46e5',
        backgroundColor: 'rgba(79,70,229,0.2)',
        fill: true,
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 0
      }
    ]
  };

  // Bounce Rate (7 days)
  bounceRateChartData: ChartData<'line'> = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        data: [5, 15, 20, 25, 30, 35, 40],
        borderColor: '#ef4444',
        backgroundColor: 'rgba(239,68,68,0.2)',
        fill: true,
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 0
      }
    ]
  };

  // ✅ Single Chart.js Options (not CanvasJS)
  lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false }
    },
    scales: {
      x: { display: false },
      y: { display: false }
    }
  };
    displayedColumns: string[] = ['country', 'visitors', 'pageViews', 'downloads', 'bounceRate'];
  dataSource = new MatTableDataSource([
    { country: 'US', visitors: 14040, pageViews: 10000, downloads: 1000, bounceRate: 30 },
    { country: 'India', visitors: 12500, pageViews: 10000, downloads: 1000, bounceRate: 45 },
    { country: 'UK', visitors: 11000, pageViews: 10000, downloads: 1000, bounceRate: 50 },
    { country: 'Brazil', visitors: 4000, pageViews: 10000, downloads: 1000, bounceRate: 30 },
    { country: 'Spain', visitors: 4000, pageViews: 10000, downloads: 1000, bounceRate: 45 },
    { country: 'Mexico', visitors: 4000, pageViews: 10000, downloads: 1000, bounceRate: 70 },
    { country: 'Russia', visitors: 4000, pageViews: 10000, downloads: 1000, bounceRate: 40 }
  ]);
campaigns: any;
}
