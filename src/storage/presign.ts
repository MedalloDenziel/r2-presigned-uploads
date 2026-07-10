import { AwsClient } from 'aws4fetch';
import { config } from '../config';

const client = new AwsClient({
  accessKeyId: config.r2.accessKeyId,
  secretAccessKey: config.r2.secretAccessKey,
  service: 's3',
  region: 'auto',
});

function bucketUrl(key: string): string {
  return `https://${config.r2.accountId}.r2.cloudflarestorage.com/${config.r2.bucketName}/${key}`;
}

export async function createPresignedPutUrl(key: string, contentType: string): Promise<string> {
  const url = new URL(bucketUrl(key));
  url.searchParams.set('X-Amz-Expires', String(config.presignedUrlTtlSeconds));

  const signedRequest = await client.sign(url.toString(), {
    method: 'PUT',
    headers: { 'content-type': contentType },
    aws: { signQuery: true },
  });

  return signedRequest.url;
}
