import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service.js'; // <-- Tambah .js

@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}