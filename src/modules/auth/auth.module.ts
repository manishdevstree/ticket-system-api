import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    JwtModule.register({
      secret: 'secret', // use your secret
      signOptions: { expiresIn: '1d' },
    }),
  ],
  exports: [JwtModule], // ✅ MUST
})
export class AuthModule {}