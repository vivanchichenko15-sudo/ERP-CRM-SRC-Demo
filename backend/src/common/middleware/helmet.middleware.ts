import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import * as helmet from 'helmet';

@Injectable()
export class HelmetMiddleware implements NestMiddleware {
  private helmetHandler;

  constructor() {
    this.helmetHandler = helmet({
      // Content Security Policy
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          scriptSrc: ["'self'"],
          imgSrc: ["'self'", 'data:', 'blob:'],
          fontSrc: ["'self'"],
          connectSrc: ["'self'"],
          frameSrc: ["'none'"],
          objectSrc: ["'none'"],
        },
      },
      // Защита от XSS
      crossOriginEmbedderPolicy: true,
      crossOriginOpenerPolicy: true,
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      
      // Защита от MIME type sniffing
      noSniff: {},
      
      // Referrer Policy
      referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
      
      // XSS Filter
      xssFilter: {},
      
      // Frameguard (защита от clickjacking)
      frameguard: { action: 'deny' },
      
      // HSTS (HTTP Strict Transport Security)
      hsts: {
        maxAge: 31536000, // 1 год
        includeSubDomains: true,
        preload: true,
      },
      
      // DNS Prefetch Control
      dnsPrefetchControl: { allow: false },
      
      // Hide X-Powered-By
      hidePoweredBy: {},
      
      // IE No Open
      ieNoOpen: {},
    });
  }

  use(req: Request, res: Response, next: NextFunction) {
    this.helmetHandler(req, res, next);
  }
}
