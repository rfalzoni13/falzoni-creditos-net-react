using FalzoniNetCreditosNf.Data.Context;
using FalzoniNetCreditosNf.Data.Models;
using Microsoft.EntityFrameworkCore;

namespace FalzoniNetCreditosNf.Data.Repositories
{
    public class CreditoRepository
    {
        private readonly FalzoniCreditosContext _context;
        public CreditoRepository(FalzoniCreditosContext context)
        {
            _context = context;
        }
        public async Task<List<Credito>> GetAllByNumeroNfseAsync(string numeroNfse)
        {
            return await _context.Credito
                .Where(x => x.NumeroNfse.Equals(numeroNfse)).ToListAsync();
        }
        public async Task<Credito?> GetByByNumeroCreditoAsync(string numeroCredito)
        {
            return await _context.Credito
                .FirstOrDefaultAsync(x => x.NumeroCredito!.Equals(numeroCredito));
        }
    }
}
