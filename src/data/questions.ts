import data from './questions.json';
export interface Question { id:string; topic:string; domain:string; approach:string; difficulty:string; stem:string; table?:{headers:string[];rows:string[][]}; choices:Record<string,string>; answer:string[]; explanation:string; wrongReasons:Record<string,string>; point:string; glossary:{en:string;ja:string;chrome:string}[]; source:{type:string;ref:string}[]; status:string; author:string }
const PUBLISHABLE = ['確認済み','公開'];
export const questions = (data as Question[]).filter(q => PUBLISHABLE.includes(q.status));
