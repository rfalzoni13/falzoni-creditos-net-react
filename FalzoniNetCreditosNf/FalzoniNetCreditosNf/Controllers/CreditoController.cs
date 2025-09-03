using FalzoniNetCreditosNf.Data.Models;
using FalzoniNetCreditosNf.Data.Repositories;
using FalzoniNetCreditosNf.Service;
using Microsoft.AspNetCore.Mvc;

namespace FalzoniNetCreditosNf.Controllers
{
    /// <summary>
    /// Controller para Gerenciamento de Créditos Constituídos
    /// </summary>
    [Route("api/creditos")]
    [ApiController]
    public class CreditoController : ControllerBase
    {
        private readonly ILogger<CreditoController> _logger;
        private readonly CreditoRepository _repository;
        private readonly PublisherService _publisherService;

        /// <summary>
        /// Construtor do CreditoController
        /// </summary>
        /// <param name="repository"></param>
        /// <param name="publisherService"></param>
        /// <param name="logger"></param>
        public CreditoController(CreditoRepository repository, PublisherService publisherService, ILogger<CreditoController> logger)
        {
            _logger = logger;
            _publisherService = publisherService;
            _repository = repository;
        }

        /// <summary>
        /// Listar Créditos Constinuídos
        /// </summary>
        /// <remarks>Retorna uma lista de créditos constituídos com base no número da NFS-e.</remarks>
        /// <response code="200">Success</response>
        /// <response code="500">Internal Server Error</response>
        /// <param name="numeroNfse">Número da NFSe.</param>
        /// <returns></returns>
        [HttpGet("{numeroNfse}")]
        public IActionResult GetCreditByNfse(string numeroNfse)
        {
            try
            {
                IEnumerable<Credito> list = _repository.GetAllByNumeroNfseAsync(numeroNfse).GetAwaiter().GetResult();
                _logger.LogInformation("Créditos constiuídos: {0}", list);
                _publisherService.PublishAsync($"Créditos constiuídos: {list}").GetAwaiter().GetResult();
                return Ok(list);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex.Message);
                return StatusCode(StatusCodes.Status500InternalServerError);
            }
        }

        /// <summary>
        /// Obter Créditos Detalhados
        /// </summary>
        /// <remarks>Retorna os detalhes de um crédito constituído específico com base no número do crédito constituído.</remarks>
        /// <response code="200">Success</response>
        /// <response code="404">Not Found</response>
        /// <response code="500">Internal Server Error</response>
        /// <param name="numeroCredito">Número do Crédito.</param>
        /// <returns></returns>
        [HttpGet("credito/{numeroCredito}")]
        public IActionResult GetCreditByNumber(string numeroCredito)
        {
            try
            {
                Credito? obj = _repository.GetByByNumeroCreditoAsync(numeroCredito)
                    .GetAwaiter().GetResult();
                if(obj == null)
                {
                    _logger.LogWarning("Nenhum registro encontrado");
                    return NotFound();
                }

                _logger.LogInformation("Créditos detalhados: {0}", obj);
                _publisherService.PublishAsync($"Créditos detalhados: {obj}").GetAwaiter().GetResult();
                return Ok(obj);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex.Message);
                return StatusCode(StatusCodes.Status500InternalServerError);
            }
        }
    }
}
