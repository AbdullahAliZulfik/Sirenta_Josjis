import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js'; // <-- Import ini
import { ApplicationsModule } from './applications/applications.module.js';

@Module({
  imports: [PrismaModule, ApplicationsModule], // <-- Tambahkan di sini
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}