import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";

@Injectable({providedIn: 'root'})

export class HttpClientService {
  constructor(private httpClient: HttpClient) {}


  // 讀取
  getApi(url: string) {
    return this.httpClient.get(url);
  }

  // 新增
  postApi(url: string, postData: any) {
    return this.httpClient.post(url, postData);
  }

  //更新
  putApi(url: string, putData: any) {
    return this.httpClient.put(url, putData);
  }

  // 刪除
  delApu(url: string,) {
    return this.httpClient.delete(url);
  }
}
