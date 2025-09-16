import Home from '../pages/home';
import AiToken from '../pages/aitoken';
import { grayscale } from './imageProcess';

export interface Action {
  url: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
}

export interface R {
  title: string;
  path: string;
  element?: React.ReactNode;
  children?: { [key: string]: R };
  action?: {
    [key: string]: Action;
  };
}

const root: { [key: string]: R } = {
  main: {
    title: '首页',
    path: '/main',
    element: <Home />,
  },
  aitoken: {
    title: 'Token分析',
    path: '/aitoken',
    element: <AiToken />,
    action: {
      analyzeToken: {
        url: 'api/aitoken',
        method: 'POST' as const,
      },
    },
  },
  iamgeProcess: {
    title: '图片处理',
    path: '/image',
    children: { grayscale },
  },
};
export default root;
