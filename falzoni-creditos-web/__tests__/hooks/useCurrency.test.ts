import { useCurrency } from '@/hooks/useCurrency'

describe('useCurrency Hook', () => {
  describe('formatação de valores monetários', () => {
    it('deve formatar valores positivos corretamente', () => {
      // Verificar o formato real primeiro e ajustar se necessário
      const result1000 = useCurrency(1000)
      const result250 = useCurrency(250.50)
      const result099 = useCurrency(0.99)
      
      expect(result1000).toMatch(/R\$\s*1\.000,00/)
      expect(result250).toMatch(/R\$\s*250,50/)
      expect(result099).toMatch(/R\$\s*0,99/)
    })

    it('deve formatar zero corretamente', () => {
      const result = useCurrency(0)
      expect(result).toMatch(/R\$\s*0,00/)
    })

    it('deve formatar valores negativos corretamente', () => {
      const result100 = useCurrency(-100)
      const result250 = useCurrency(-250.75)
      
      expect(result100).toMatch(/-R\$\s*100,00/)
      expect(result250).toMatch(/-R\$\s*250,75/)
    })

    it('deve tratar valores nulos e indefinidos', () => {
      expect(useCurrency(null as any)).toBe('R$ 0,00')
      expect(useCurrency(undefined as any)).toBe('R$ 0,00')
    })

    it('deve formatar valores decimais longos corretamente', () => {
      const result123 = useCurrency(123.456789)
      const result999 = useCurrency(999.999)
      
      expect(result123).toMatch(/R\$\s*123,46/)
      expect(result999).toMatch(/R\$\s*1\.000,00/)
    })

    it('deve formatar valores grandes corretamente', () => {
      const result1M = useCurrency(1000000)
      const result123M = useCurrency(123456789.12)
      
      expect(result1M).toMatch(/R\$\s*1\.000\.000,00/)
      expect(result123M).toMatch(/R\$\s*123\.456\.789,12/)
    })

    it('deve usar formatação brasileira de moeda', () => {
      const result = useCurrency(1234.56)
      expect(result).toContain('R$')
      expect(result).toContain('1.234,56')
    })
  })
})
