import { usePercentage } from '@/hooks/usePercentage'

describe('usePercentage Hook', () => {
  describe('formatação de porcentagens', () => {
    it('deve formatar valores positivos corretamente', () => {
      expect(usePercentage(5.0)).toBe('5.00%')
      expect(usePercentage(3.5)).toBe('3.50%')
      expect(usePercentage(10)).toBe('10.00%')
      expect(usePercentage(25.75)).toBe('25.75%')
    })

    it('deve formatar zero corretamente', () => {
      expect(usePercentage(0)).toBe('0.00%')
    })

    it('deve formatar valores negativos corretamente', () => {
      expect(usePercentage(-5)).toBe('-5.00%')
      expect(usePercentage(-3.25)).toBe('-3.25%')
    })

    it('deve tratar valores nulos e indefinidos', () => {
      expect(usePercentage(null as any)).toBe('0%')
      expect(usePercentage(undefined as any)).toBe('0%')
    })

    it('deve tratar valores NaN', () => {
      expect(usePercentage(NaN)).toBe('0%')
      expect(usePercentage('abc' as any)).toBe('0%')
    })

    it('deve formatar valores decimais com precisão', () => {
      expect(usePercentage(5.123456)).toBe('5.12%')
      expect(usePercentage(3.999)).toBe('4.00%')
      expect(usePercentage(2.555)).toBe('2.56%')
    })

    it('deve formatar valores muito pequenos', () => {
      expect(usePercentage(0.01)).toBe('0.01%')
      expect(usePercentage(0.001)).toBe('0.00%')
    })

    it('deve formatar valores grandes', () => {
      expect(usePercentage(100)).toBe('100.00%')
      expect(usePercentage(250.5)).toBe('250.50%')
      expect(usePercentage(1000)).toBe('1000.00%')
    })

    it('deve converter strings numéricas válidas', () => {
      expect(usePercentage('5.5' as any)).toBe('5.50%')
      expect(usePercentage('10' as any)).toBe('10.00%')
    })
  })
})
