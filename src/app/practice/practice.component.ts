import { Router } from '@angular/router';

//你要告訴系統你引用的套件/服務/函式 來自哪裡
import { Component, input, output } from '@angular/core';
import { ExampleService } from '../@services/example.service';
import { SecondComponent } from "../second/second.component";
import { FormsModule } from "@angular/forms";



// 設定這個TS跟哪個畫面/css綁定
// 設定HTML引用的套件跟標籤名稱
@Component({
  // selector是這個畫面的標籤名稱
  selector: 'app-practice',
  // imports寫的是"畫面HTML"用到的套件跟元件名稱
  imports: [FormsModule, SecondComponent],
  templateUrl: './practice.component.html',
  styleUrl: './practice.component.scss'
})



// 這個頁面的TS內容(寫在{}裡面)
// class後面寫的PracticeComponent叫作這個元件的名稱
export class PracticeComponent {
   userName = '';
  userEmail = '';
  userAddress = '';


   onSubmit(data: {
    name: string;
    email: string;
    address: string;
  }) {
    this.userName = data.name;
    this.userEmail = data.email;
    this.userAddress = data.address;
  }
  // userName !: string;
  // useremail !: string;
  // useradress !: string;
  // changeUserName = output<string>();

  // sendData() {
  //   this.changeUserName.emit('BBAACC');

  // }

  // inputData!: string;
  // userName: string = '';
  // constructor(
  //   private router: Router,
  //   private exampleService: ExampleService
  // ) { }


  // 用來傳遞資料跟切換畫面
  // sendData() {
  // this.exampleService.sendData = "Allen";
  // this.router.navigateByUrl('second');
  // this.exampleService.userInfo={

  // }
  // }


}
