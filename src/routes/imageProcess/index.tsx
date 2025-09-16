import type { R } from '..';
import Grayscale from '../../pages/imageProcess/grayscale';

export const grayscale: R = {
  title: '灰度',
  path: '/grayscale',
  element: <Grayscale />,
  action: {
    grayscale: {
      url: '/api/image/grayscale',
      method: 'POST',
    },
  },
};
