import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AiService } from './ai.service';
import { DraftSnackDto } from './dto/draft-snack.dto';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('draft-snack')
  async createDraft(@Body() dto: DraftSnackDto) {
    const draft = await this.aiService.generateSnackDraft(dto.prompt);
    return {
      message: 'Draf berhasil dibuat. Silakan periksa sebelum menyimpan.',
      data: draft,
    };
  }
}