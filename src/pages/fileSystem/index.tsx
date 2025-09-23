import { useState } from 'react';
import { Document, Page } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { List } from 'react-virtualized';
import 'react-virtualized/styles.css'; // 默认样式
import styles from './index.module.scss';

const FileSystem = () => {
  const [numPages, setNumPages] = useState(0);

  const rowRenderer = ({
    index, // 当前行索引
    key, // 唯一key
    style, // 必须绑定到外层div，react-virtualized控制定位
  }: any) => (
    <div key={key} style={style}>
      <Page pageNumber={index + 1} width={800} />
    </div>
  );
  return (
    <div className={styles.container}>
      <div style={{ width: 180 }}>aaa</div>
      <Document
        file="/test.pdf" // public 文件夹下的文件
        onLoadSuccess={({ numPages }) => {
          setNumPages(numPages);
        }}
      >
        {numPages > 0 && (
          <List
            width={820}
            height={800}
            rowCount={numPages}
            rowHeight={1132} // 要和上面的page的width保持A4纸的比例
            rowRenderer={rowRenderer}
            overscanRowCount={2} // 预加载上下2页
          />
        )}
      </Document>
    </div>
  );
};

export default FileSystem;
