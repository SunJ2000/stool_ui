import { Input, Segmented } from 'antd';
import styles from './index.module.scss';
import { useState, useEffect, useCallback } from 'react';
import root from '../../routes';
import { debounce } from '../../help/util';
import { apiClient } from '../../help/apiClient';

const options = [
  {
    label: 'GPT-3.5',
    value: 'gpt-3.5-turbo',
  },
  {
    label: 'GPT-4o',
    value: 'gpt-4o',
  },
  {
    label: 'GPT-5',
    value: 'gpt-5',
  },
];
const colors = ['#ffcccc', '#ccffcc', '#ccccff'];

const AiToken = () => {
  const [tokens, setTokens] = useState<string[]>([]);
  const [model, setModel] = useState<string>('gpt-3.5-turbo');
  const [text, setText] = useState<string>();

  const handleChange = useCallback(() => {
    if (!text) return;
    const action = root.aitoken.action!.analyzeToken;
    // 使用 apiClient 发送请求
    apiClient.post(action, { text, model }).then((res) => {
      setTokens(res.tokens);
    });
  }, [model, text]);

  const handleTextChange = debounce((v: string) => {
    setText(v);
  }, 300);

  useEffect(() => {
    handleChange();
  }, [handleChange]);

  return (
    <div className={styles.container}>
      <div className={styles.parseBody}>
        <div className={styles.info}>
          OpenAI的大型语言模型通过 token 处理文本——这些 token
          是文本中常见的字符序列。模型通过学习理解这些 token 之间的统计关系，并擅长生成 token
          序列中的下一个 token。
          <br />
          <br />
          您可以使用下方工具来了解语言模型如何将一段文本拆分为 token，并查看该文本包含的 token
          总数。
        </div>
        <div style={{ display: 'inline-block' }}>
          <Segmented
            options={options}
            style={{ width: 'auto' }}
            onChange={(value) => {
              setModel(value);
            }}
          />
        </div>
        <Input.TextArea
          placeholder="请输入内容"
          rows={6}
          style={{ margin: '10px 0' }}
          showCount
          onChange={(e) => {
            handleTextChange(e.target.value);
          }}
        />
        <div className={styles.tokensCount}>
          <span>Tokens</span>
          <span>{tokens.length}</span>
        </div>

        <div className={styles.tokensDisplay}>
          {tokens.map((token, index) => (
            <span key={index} style={{ backgroundColor: colors[index % 3] }}>
              {token}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AiToken;
