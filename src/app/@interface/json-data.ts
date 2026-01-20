// 建立指令 ng g i @interface/jsonData
export interface User {
  userName: string;
  // 加了"?"代表非必填，這個值可有可無
  level: number;
  props: Array<Props>
}

export interface Props {
  propsName: string,
  amount: number
}




