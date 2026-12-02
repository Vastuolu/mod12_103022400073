import { Test } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { PrismaService } from '../prisma/prisma.service';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { title } from 'process';

describe('TasksService', () => {
  let service: TasksService;

  const prismaMock = {
    task: { findUnique: jest.fn<any>(), delete: jest.fn() }
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [TasksService, { provide: PrismaService, useValue: prismaMock }]
    }).compile();

    service = module.get(TasksService);
    jest.clearAllMocks();
  });

  // TODO tes NotFound (Bagian B): lengkapi tes ini berdasarkan kerangka TP-2 dan jawaban TP Anda,
  // sehingga tes ini memverifikasi findOne melempar NotFoundException saat task tidak ditemukan.
  
  it('findOne melempar NotFoundException jika task tidak ditemukan', async () => {
      prismaMock.task.findUnique.mockResolvedValue(null);
      await expect(service.findOne('missing')).rejects.toThrow(NotFoundException);
  }); 
      
  // TODO tes AAA (Bagian B): tambahkan di sini dua tes dengan pola Arrange, Act, Assert
  // (findOne mengembalikan task jika ditemukan, dan remove memanggil delete untuk id yang ada)
  // sesuai instruksi Jurnal Bagian B.
  it('mengembalikan task jika ditemukan', async()=>{
    const task = {id:'1',title:'Test'};
    prismaMock.task.findUnique.mockResolvedValue(task);
    await expect(service.findOne('1')).resolves.toEqual(task);
  })

  it('remove memanggil delete untuk id yang ada', async ()=>{
    prismaMock.task.findUnique.mockResolvedValue(null);

    await expect(service.remove('missing')).rejects.toThrow(NotFoundException);
    expect(prismaMock.task.delete).not.toHaveBeenCalled();
  });

});
