import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

// 上面這區塊是用來告訴系統這隻檔案是大家共用的
// 因為上面這區塊 在我的專案一開始執行的時候就會把這隻檔案執行在後台



export class ExampleService {

  sendData!: string;

  constructor() { }
}
