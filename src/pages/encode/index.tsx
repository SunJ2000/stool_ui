import { Button, Input, Select, Space } from 'antd';
import styles from './index.module.scss';
import { useState, useCallback } from 'react';
import CryptoJS from 'crypto-js';

const options = [
  {
    label: 'Url',
    value: 'Url',
  },
  {
    label: 'Md5',
    value: 'Md5',
  },
  {
    label: 'SHA-256',
    value: 'SHA-256',
  },
  {
    label: 'AES',
    value: 'AES',
  },
  {
    label: 'RSA',
    value: 'RSA',
  },
];

const NotDecode = ['Md5', 'SHA-256'];

const Encode = () => {
  const [algorithm, setAlgorithm] = useState<string>('Url');
  const [inputText, setInputText] = useState<string>();
  const [outputText, setOutputText] = useState<string>();

  const encode = useCallback(() => {
    if (!inputText) return;
    switch (algorithm) {
      case 'Url':
        setOutputText(encodeURIComponent(inputText));
        break;
      case 'Md5':
        setOutputText(CryptoJS.MD5(inputText).toString());
        break;
      case 'SHA-256':
        setOutputText(CryptoJS.SHA256(inputText).toString());
        break;
    }
  }, [algorithm, inputText]);

  const decode = useCallback(() => {
    if (!inputText) return;
    switch (algorithm) {
      case 'Url':
        setOutputText(decodeURIComponent(inputText));
        break;
    }
  }, [algorithm, inputText]);

  return (
    <div className={styles.container}>
      <div className={styles.Body}>
        <Select
          defaultValue="Url"
          style={{ width: 120 }}
          options={options}
          onChange={(v) => {
            setAlgorithm(v);
          }}
        />
        <Input.TextArea
          placeholder="请输入内容"
          rows={6}
          style={{ margin: '10px 0' }}
          showCount
          onChange={(e) => {
            setInputText(e.target.value);
          }}
        />
        <Space>
          <Button type="primary" onClick={encode}>
            加密
          </Button>
          <Button type="primary" onClick={decode} disabled={NotDecode.includes(algorithm)}>
            解密
          </Button>
        </Space>
        <Input.TextArea rows={6} style={{ margin: '10px 0' }} showCount value={outputText} />
      </div>
    </div>
  );
};

export default Encode;
