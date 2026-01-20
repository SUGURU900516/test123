import { RouterLink } from '@angular/router';
import { ExampleService } from './../@services/example.service';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-second',
  imports: [FormsModule],
  templateUrl: './second.component.html',
  styleUrl: './second.component.scss',
  template: `<p>名字是：{{ name }}</p>`
})
export class SecondComponent {
  // constructor(private ExampleService: ExampleService) { }
  // @Input()告訴系統這個全域變數"可能"會是外面傳遞進來的資料
  // @Input() name!: string;
  // @Input() userName2!: string;
  // @Input() useremail2!: string;
  // @Input() useradress2!: string;
  name = '';
  email = '';
  address = '';

  @Output() submitData = new EventEmitter<{
    name: string;
    email: string;
    address: string;
  }>();

  send() {
    this.submitData.emit({
      name: this.name,
      email: this.email,
      address: this.address
    });
  }
  // test(event: string) {
  //   console.log(event);
  // }
  // 讓全域變數outputEmit 等於Output的函式
  // outputEmit = output<string>();

  // sendData() {
  //   觸發outputEmail這個函式中的emit函式並且()內要寫你要丟出去的內容
  //   this.outputEmit.emit("Allen");

}
// ngOnInit(): void {
// console.log(this.ExampleService.sendData);
// this.userInfo = this.ExampleService.userInfo;
// }
