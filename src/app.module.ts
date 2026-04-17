import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './modules/users/users.module';
import { TicketsModule } from './modules/tickets/tickets.module';
import { AuthModule } from './modules/auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CommentsModule } from './modules/comments/comments.module';

@Module({
  imports: [UsersModule, TicketsModule, AuthModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'ticket-new',
      autoLoadEntities: true,
      synchronize: true,
      logging: true,
    }),
    CommentsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  constructor() {
    console.log('🔗 Connecting to database...');
  }

  onModuleInit() {
    console.log('✅ Database connection successful!');
  }

  onModuleDestroy() {
    console.log('❌ Database connection closed!');
  }
}
