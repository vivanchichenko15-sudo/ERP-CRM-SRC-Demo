import { Injectable, NestMiddleware, Logger } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class SecurityLoggerMiddleware implements NestMiddleware {
  private readonly logger = new Logger('SecurityLogger');

  use(req: Request, res: Response, next: NextFunction) {
    const { method, originalUrl, ip } = req;
    const userAgent = req.headers['user-agent'] || 'unknown';
    const startTime = Date.now();

    // Логируем начало запроса
    this.logger.debug(`${method} ${originalUrl} - IP: ${ip} - UA: ${userAgent}`);

    // Логируем завершение запроса
    res.on('finish', () => {
      const duration = Date.now() - startTime;
      const { statusCode } = res;

      // Логируем подозрительные активности
      if (statusCode === 401 || statusCode === 403) {
        this.logger.warn(
          `SECURITY: ${method} ${originalUrl} - Status: ${statusCode} - IP: ${ip} - Duration: ${duration}ms`
        );
      } else if (statusCode >= 500) {
        this.logger.error(
          `ERROR: ${method} ${originalUrl} - Status: ${statusCode} - IP: ${ip} - Duration: ${duration}ms`
        );
      } else {
        this.logger.log(
          `${method} ${originalUrl} - Status: ${statusCode} - Duration: ${duration}ms`
        );
      }
    });

    next();
  }
}
