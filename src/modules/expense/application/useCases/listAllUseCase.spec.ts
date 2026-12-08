import { describe, expect, it, vi } from 'vitest';
import { ListAllUseCase } from './listAllUseCase.js';
import { Role } from '../../../../shared/auth/role.enum.js';
import type { ExpenseRepository } from '../../domain/repository/expense.repository.js';

describe('ListAllUseCase', () => {
  it('un empleado solo consulta sus propios gastos', async () => {
    // Preparar: un repositorio falso, sin base de datos
    const listAll = vi.fn().mockResolvedValue([]);
    const listByUser = vi.fn().mockResolvedValue([]);
    const repository = { listAll, listByUser } as unknown as ExpenseRepository;
    const useCase = new ListAllUseCase(repository);

    // Actuar: Ana, que es empleada, pide la lista
    await useCase.execute({ oid: 'ana-123', name: 'Ana', roles: [Role.EMPLOYEE] });

    // Comprobar: pidió solo los de Ana, nunca los de todos
    expect(listByUser).toHaveBeenCalledWith('ana-123');
    expect(listAll).not.toHaveBeenCalled();
  });
});
