import { Router } from 'express';
import { v4 as uuid } from 'uuid';
import { createPresignedPutUrl } from '../storage/presign';
import { config } from '../config';

export const uploadRouter = Router();

uploadRouter.post('/request', async (req, res) => {
  const { fileName, contentType } = req.body as { fileName?: string; contentType?: string };

  if (!fileName || !contentType) {
    return res.status(400).json({ error: 'fileName and contentType are required' });
  }
  if (!config.allowedContentTypes.includes(contentType)) {
    return res.status(400).json({
      error: `contentType must be one of: ${config.allowedContentTypes.join(', ')}`,
    });
  }

  const extension = fileName.includes('.') ? fileName.split('.').pop() : undefined;
  const key = extension ? `${uuid()}.${extension}` : uuid();

  const uploadUrl = await createPresignedPutUrl(key, contentType);
  const expiresAt = new Date(Date.now() + config.presignedUrlTtlSeconds * 1000).toISOString();

  return res.status(200).json({ key, uploadUrl, expiresAt });
});
