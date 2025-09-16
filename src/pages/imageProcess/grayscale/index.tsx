import { Button, Image, Spin, Upload } from 'antd';
import styles from './index.module.scss';
import { UploadOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { apiClient } from '../../../help/apiClient';
import { grayscale } from '../../../routes/imageProcess';

const Grayscale = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (file: File) => {
    setUploading(true);

    // Create preview of original image
    const reader = new FileReader();
    reader.onload = (e) => {
      setOriginalImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    // Upload to server
    const formData = new FormData();
    formData.append('image', file);
    apiClient
      .post(grayscale.action!.grayscale, formData)
      .then((res) => {
        const imageUrl = URL.createObjectURL(res);
        setProcessedImage(imageUrl);
      })
      .finally(() => {
        setUploading(false);
      });
  };

  const beforeUpload = (file: File) => {
    handleUpload(file);
    return false; // Prevent default upload behavior
  };

  return (
    <div className={styles.container}>
      <div className={styles.Body}>
        <div className={styles.info}>将图片置灰</div>

        <Upload beforeUpload={beforeUpload} showUploadList={false} accept="image/*">
          <Button icon={<UploadOutlined />}>选择图片</Button>
        </Upload>

        {uploading && (
          <div className={styles.loading}>
            <Spin tip="处理中..." />
          </div>
        )}

        <div className={styles.imageContainer}>
          {originalImage && (
            <div className={styles.imageSection}>
              <h3>原始图片</h3>
              <Image src={originalImage} alt="Original" className={styles.image} />
            </div>
          )}

          {processedImage && (
            <div className={styles.imageSection}>
              <h3>处理后图片</h3>
              <Image src={processedImage} alt="Processed" className={styles.image} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Grayscale;
