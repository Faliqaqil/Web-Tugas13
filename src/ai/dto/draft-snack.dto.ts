import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class DraftSnackDto {
  @IsString({ message: 'Input deskripsi harus berupa teks' })
  @IsNotEmpty({ message: 'Deskripsi jajanan tidak boleh kosong' })
  @MinLength(3, { message: 'Deskripsi terlalu pendek' })
  @MaxLength(500, { message: 'Deskripsi maksimal 500 karakter' })
  prompt!: string;
}