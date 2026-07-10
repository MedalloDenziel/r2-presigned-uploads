import 'dotenv/config';

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required env var: ${name}`);
  return value;
}

export const config = {
  port: Number(process.env.PORT ?? 3002),
  r2: {
    accountId: required('R2_ACCOUNT_ID'),
    accessKeyId: required('R2_ACCESS_KEY_ID'),
    secretAccessKey: required('R2_SECRET_ACCESS_KEY'),
    bucketName: required('R2_BUCKET_NAME'),
  },
  presignedUrlTtlSeconds: Number(process.env.PRESIGNED_URL_TTL_SECONDS ?? 300),
  allowedContentTypes: (process.env.ALLOWED_CONTENT_TYPES ?? 'image/png,image/jpeg,application/pdf')
    .split(',')
    .map((type) => type.trim()),
};
