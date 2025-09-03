import { useDate } from '@/hooks/useDate'

// Mock do moment
jest.mock('moment', () => {
  const originalMoment = jest.requireActual('moment')
  return {
    __esModule: true,
    default: (date: any) => originalMoment(date),
  }
})

describe('useDate Hook', () => {
  describe('formatação de datas', () => {
    it('deve formatar datas válidas corretamente', () => {
      // Usar timestamps específicos para evitar problemas de timezone
      const date1 = new Date(2024, 0, 15) // 15 de janeiro de 2024
      expect(useDate(date1)).toBe('15/01/2024')
      
      const date2 = new Date(2023, 11, 31) // 31 de dezembro de 2023
      expect(useDate(date2)).toBe('31/12/2023')
      
      const date3 = new Date(2024, 1, 29) // 29 de fevereiro de 2024 (ano bissexto)
      expect(useDate(date3)).toBe('29/02/2024')
    })

    it('deve formatar datas com zeros à esquerda', () => {
      const date = new Date(2024, 0, 5) // 5 de janeiro de 2024
      expect(useDate(date)).toBe('05/01/2024')
    })

    it('deve formatar datas do primeiro dia do ano', () => {
      const date = new Date(2024, 0, 1) // 1 de janeiro de 2024
      expect(useDate(date)).toBe('01/01/2024')
    })

    it('deve formatar datas do último dia do ano', () => {
      const date = new Date(2024, 11, 31) // 31 de dezembro de 2024
      expect(useDate(date)).toBe('31/12/2024')
    })

    it('deve tratar datas inválidas', () => {
      const invalidDate = new Date('invalid-date')
      expect(useDate(invalidDate)).toBe('Invalid date')
    })

    it('deve formatar datas históricas', () => {
      const historicDate = new Date(1990, 5, 15) // 15 de junho de 1990
      expect(useDate(historicDate)).toBe('15/06/1990')
    })

    it('deve formatar datas futuras', () => {
      const futureDate = new Date(2030, 7, 25) // 25 de agosto de 2030
      expect(useDate(futureDate)).toBe('25/08/2030')
    })
  })
})
