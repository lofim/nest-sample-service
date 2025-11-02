import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';

import { passportJwtSecret } from 'jwks-rsa';
import { ExtractJwt, Strategy } from 'passport-jwt';
import config from 'src/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      secretOrKeyProvider: passportJwtSecret({
        cache: true,
        rateLimit: true,
        jwksRequestsPerMinute: 5,
        jwksUri: config.auth.jkwsUri,
        handleSigningKeyError: (err: Error | null) => console.error(err), // do it better in real app!
      }),
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      audience: config.auth.audience,
      issuer: config.auth.issuer,
      algorithms: [config.auth.algorithm],
    });
  }

  validate(payload: unknown): unknown {
    console.log('Decoded JWT payload:', payload);
    return payload; // or your user lookup
  }
}
