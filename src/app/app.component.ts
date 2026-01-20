import { Component, AfterViewInit, ViewChild } from '@angular/core';
import { HttpClientService } from './@http-services/http-client.service';
import { MatTableDataSource, MatTableModule } from '@angular/material/table'
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { FormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { provideNativeDateAdapter } from '@angular/material/core';
// export interface PeriodicElement {
//   name: string;
//   position: number;
//   weight: number;
//   symbol: string;
// }

// const ELEMENT_DATA: PeriodicElement[] = [
//   { position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H' },
//   { position: 2, name: 'Helium', weight: 4.0026, symbol: 'He' },
//   { position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li' },
//   { position: 4, name: 'Beryllium', weight: 9.0122, symbol: 'Be' },
//   { position: 5, name: 'Boron', weight: 10.811, symbol: 'B' },
//   { position: 6, name: 'Carbon', weight: 12.0107, symbol: 'C' },
//   { position: 7, name: 'Nitrogen', weight: 14.0067, symbol: 'N' },
//   { position: 8, name: 'Oxygen', weight: 15.9994, symbol: 'O' },
//   { position: 9, name: 'Fluorine', weight: 18.9984, symbol: 'F' },
//   { position: 10, name: 'Neon', weight: 20.1797, symbol: 'Ne' },
//   { position: 11, name: 'Sodium', weight: 22.9897, symbol: 'Na' },
//   { position: 12, name: 'Magnesium', weight: 24.305, symbol: 'Mg' },
//   { position: 13, name: 'Aluminum', weight: 26.9815, symbol: 'Al' },
//   { position: 14, name: 'Silicon', weight: 28.0855, symbol: 'Si' },
//   { position: 15, name: 'Phosphorus', weight: 30.9738, symbol: 'P' },
//   { position: 16, name: 'Sulfur', weight: 32.065, symbol: 'S' },
//   { position: 17, name: 'Chlorine', weight: 35.453, symbol: 'Cl' },
//   { position: 18, name: 'Argon', weight: 39.948, symbol: 'Ar' },
//   { position: 19, name: 'Potassium', weight: 39.0983, symbol: 'K' },
//   { position: 20, name: 'Calcium', weight: 40.078, symbol: 'Ca' },
// ];


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MatTableModule, MatPaginatorModule, FormsModule,
    MatInputModule, MatDatepickerModule, MatFormFieldModule],
  providers: [provideNativeDateAdapter()],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})

export class AppComponent {
  // ngAfterViewInit(): void {
  //   throw new Error('Method not implemented.');
  // }

  private readonly _currentYear = new Date().getFullYear();
  readonly minDate = new Date(this._currentYear - 20, 0, 1);
  readonly maxDate = new Date(this._currentYear + 1, 11, 31);


  title = 'xxx';
  inputData!: string;
  ngOnInit(): void {
    let newData = '2026/1/2';
    // 方法一 轉成時間格式new Date()
    let dateData = new Date(newData);
    this.inputData = dateData.getFullYear() + '-';
    // 日期格式抓月份是從0開始，所以最終結果要+1
    if ((dateData.getMonth() + 1) < 10) {
      this.inputData = this.inputData + '0' + (dateData.getMonth() + 1) + '-';
    } else
      this.inputData = this.inputData + (dateData.getMonth() + 1) + '-';
    if (dateData.getDate() < 10) {
      this.inputData = this.inputData + '0' + dateData.getDate();
    } else
      this.inputData = this.inputData + dateData.getDate();



  }
}



// displayedColumns: string[] = ['position', 'name', 'weight', 'symbol'];
//dataSource是mat-table用來存放資料的地方，並且告訴系統資料的類型(PeriodElement)
// dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);

// @ViewChild(MatPaginator) paginator!: MatPaginator;

// ngAfterViewInit() {
//   this.dataSource.paginator = this.paginator;
// }
// }










function join(arg0: string) {
  throw new Error('Function not implemented.');
}
// 下面是串接Api
// constructor(private httpClientService: HttpClientService) { }

// ngOnInit(): void {
//   this.httpClientService
//     .getApi('https://api.freeapi.app/api/v1/public/randomusers')
//     .subscribe((res) => console.log(res));

//   let postData = {
//     userName: 'Allen',
//     userAge: 18
//   }

//   this.httpClientService
//     .postApi('https://api.freeapi.app/api/v1/kitchen-sink/httpmethods/post', postData)
//     .subscribe((res: any) => console.log(res));
// }
