import { createContext } from "react";

export const CartContext = createContext({
  items: [], // 기본값 설정해주면 작업 효율 Up!!(자동 완성 등..)
});
