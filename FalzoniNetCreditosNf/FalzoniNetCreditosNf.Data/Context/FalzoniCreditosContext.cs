using FalzoniNetCreditosNf.Data.Models;
using Microsoft.EntityFrameworkCore;

namespace FalzoniNetCreditosNf.Data.Context
{
    public class FalzoniCreditosContext : DbContext
    {
        public FalzoniCreditosContext(DbContextOptions<FalzoniCreditosContext> options)
        : base(options)
        {
        }

        public DbSet<Credito> Credito { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Credito>()
                .HasKey(c => c.Id);

            modelBuilder.Entity<Credito>()
                .Property(c => c.NumeroCredito)
                .IsRequired()
                .HasMaxLength(50);

            modelBuilder.Entity<Credito>()
                .Property(c => c.NumeroNfse)
                .IsRequired()
                .HasMaxLength(50);

            modelBuilder.Entity<Credito>()
                .Property(c => c.DataConstituicao)
                .IsRequired()
                .HasConversion(
                    v => v,
                    v => DateTime.SpecifyKind(v, DateTimeKind.Utc));

            modelBuilder.Entity<Credito>()
                .Property(c => c.ValorIssqn)
                .IsRequired()
                .HasPrecision(15,2);

            modelBuilder.Entity<Credito>()
                .Property(c => c.TipoCredito)
                .IsRequired()
                .HasMaxLength(50);

            modelBuilder.Entity<Credito>()
                .Property(c => c.SimplesNacional)
                .IsRequired();

            modelBuilder.Entity<Credito>()
                .Property(c => c.Aliquota)
                .IsRequired()
                .HasPrecision(15,2);

            modelBuilder.Entity<Credito>()
                .Property(c => c.ValorFaturado)
                .IsRequired()
                .HasPrecision(15, 2);

            modelBuilder.Entity<Credito>()
                .Property(c => c.ValorDeducao)
                .IsRequired()
                .HasPrecision(15, 2);

            modelBuilder.Entity<Credito>()
                .Property(c => c.BaseCalculo)
                .IsRequired()
                .HasPrecision(15, 2);

            base.OnModelCreating(modelBuilder);
        }
    }
}
