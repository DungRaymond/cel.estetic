'use server';

import { registerUploadcareAsset } from '@/lib/uploadcare-assets';

export async function registerUploadcareAssetAction(fileId: string) {
  return registerUploadcareAsset(fileId);
}