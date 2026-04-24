// postcss-px-to-viewport.d.ts
declare module 'postcss-px-to-viewport' {
  type Options = {
    unitToConvert?: 'px' | 'rem' | 'cm' | 'em';
    viewportWidth?: number;      // (必填) 设计稿宽度
    viewportHeight?: number;     // 视口高度
    unitPrecision?: number;      // 单位转换后保留的精度
    viewportUnit?: string;       // 转换后的视口单位
    fontViewportUnit?: string;   // 字体转换后的视口单位
    selectorBlackList?: (string | RegExp)[];
    propList?: string[];
    minPixelValue?: number;
    mediaQuery?: boolean;
    replace?: boolean;
    landscape?: boolean;
    landscapeUnit?: string;
    landscapeWidth?: number;
    exclude?: (RegExp | string)[]; // 新增 exclude 属性
    include?: (RegExp | string)[];
  };
  // 这里用 function 声明比箭头函数更稳定
  export default function (options: Partial<Options>): any;
}