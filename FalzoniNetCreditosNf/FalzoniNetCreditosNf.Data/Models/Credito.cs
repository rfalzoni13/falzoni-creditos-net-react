using System.Text.Json.Serialization;

namespace FalzoniNetCreditosNf.Data.Models
{
    public class Credito
    {
        [JsonIgnore]
        public long Id { get; set; }

        public required string NumeroCredito { get; set; }
        
        public required string NumeroNfse { get; set; }
        
        public DateTime DataConstituicao { get; set; }
        
        public decimal ValorIssqn { get; set; }
        
        public required string TipoCredito { get; set; }
        
        public bool SimplesNacional { get; set; }
        
        public decimal Aliquota { get; set; }
        
        public decimal ValorFaturado { get; set; }
        
        public decimal ValorDeducao { get; set; }
        
        public decimal BaseCalculo { get; set; }
    }
}
