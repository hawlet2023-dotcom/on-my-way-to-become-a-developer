import { StatusCodes } from 'http-status-codes';
import { getUploadedText } from '../../../utils/ingest-text.js';
import {
  ingestMysqlService,
  queryMysqlService,
} from '../service/mysql.service.js';

/**
 * POST /api/mysql
 * Ingest step: read the uploaded text, then hand it to the service which
 * chunks, embeds, and stores it. Controllers stay thin; logic lives in services.
 */
export const postMysqlController = async (req, res, next) => {
  try {
    const text = getUploadedText(req);
    const result = await ingestMysqlService(text);

    res.status(StatusCodes.CREATED).json({
      success: true,
      message: 'Documents chunked, embedded, and stored in MySQL.',
      data: result,
    });
  } catch (error) {
    // Forward any error to the central error handler
    next(error);
  }
};

