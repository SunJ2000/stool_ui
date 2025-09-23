import AiToken from '../pages/aitoken';
import Encode from '../pages/encode';
import FileSystem from '../pages/fileSystem';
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
  imageProcess: {
    title: '图片处理',
    path: '/image',
    children: { grayscale },
  },
  encode: {
    title: '编码解码',
    path: '/encode',
    element: <Encode />,
  },
  fileSystem: {
    title: '文件管理',
    path: '/fileSystem',
    element: <FileSystem />,
  },
};
export default root;
