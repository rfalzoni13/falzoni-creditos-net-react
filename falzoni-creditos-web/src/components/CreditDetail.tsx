import React from 'react';
import './CreditDetail.css';
import { Card, CardContent, Typography, Box, Divider, CardHeader, Button } from '@mui/material';
import { AttachMoney, Summarize, Info, CreditCard } from '@mui/icons-material';
import { useDate } from '@/hooks/useDate';
import { useCurrency } from '@/hooks/useCurrency';
import { usePercentage } from '@/hooks/usePercentage';

const CreditDetail = (props: any) => {
    const { onBack } = props;

    return (
        <Box className="container" component="div">
            <Card sx={{ marginX: 25, borderRadius: 5 }}>
                <CardHeader
                    title={
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <CreditCard sx={{ verticalAlign: 'middle', mr: 1 }} />
                            Detalhes do Crédito
                        </Box>
                    }
                    subheader={<Typography variant="body2">Número do Crédito: {props.credito?.numeroCredito}</Typography>}
                    sx={{
                        backgroundColor: 'primary.main',
                        color: 'primary.contrastText'
                    }}
                />
                <CardContent>
                    <Box component="div" className="credit-info-grid">
                        <Box component="div" className="info-section">
                            {/* Container para os dois grids alinhados horizontalmente */}
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 3 }}>
                                {/* Primeiro Box - Seção de Valores Financeiros */}
                                <Box sx={{ flex: 1 }}>
                                    <Typography variant="h6" gutterBottom component="div" marginBottom={2}>
                                        <Info sx={{ verticalAlign: 'middle', mr: 1 }} />
                                        Informações Básicas
                                    </Typography>
                                    <Box className="info-item"><label>Número do Crédito:</label> <span className='value'>{props.credito?.numeroCredito}</span></Box>
                                    <Box className="info-item"><label>Número da NFSe:</label> <span className='value'>{props.credito?.numeroNfse}</span></Box>
                                    <Box className="info-item"><label>Data de Constituição:</label> <span className='value'>{useDate(props.credito?.dataConstituicao)}</span></Box>
                                    <Box className="info-item"><label>Tipo de Crédito:</label> <span className='value'>{props.credito?.tipoCredito}</span></Box>
                                    <Box className="info-item" sx={{ color: props.credito?.simplesNacional ? 'success.main' : 'error.main' }}>
                                        <label>Simples Nacional:</label> <span className='value'>{props.credito?.simplesNacional ? 'SIM' : 'NÃO'}</span>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                        {/* Divider vertical */}
                        <Divider orientation="vertical" flexItem />
                        <Box component="div" className="info-section">
                            {/* Segundo Box - Seção de Valores Financeiros */}
                            <Box sx={{ flex: 1 }}>
                                <Typography variant="h6" gutterBottom component="div" marginBottom={3}>
                                    <AttachMoney sx={{ verticalAlign: 'middle', mr: 1 }} />
                                    Resumo do Cálculo
                                </Typography>
                                <Box component="div" className='info-item highlight'>
                                    <label>Valor ISSQN:</label>
                                    <span className='value currency-highlight'>{useCurrency(props.credito?.valorIssqn)}</span>
                                </Box>
                                <Box className="info-item"><label>Alíquota:</label> <span className='value'>{usePercentage(props.credito?.aliquota)}</span></Box>
                                <Box className="info-item"><label>Valor Faturado:</label> <span className='value'>{useCurrency(props.credito?.valorFaturado)}</span></Box>
                                <Box className="info-item" sx={{ color: 'error.main' }}>
                                    <label>Valor Dedução:</label> <span className='value deduction'>{useCurrency(props.credito?.valorDeducao)}</span>
                                </Box>
                                <Box className="info-item"><label>Base de Cálculo:</label> <span className='value'>{useCurrency(props.credito?.baseCalculo)}</span></Box>
                            </Box>
                        </Box>
                    </Box>

                    <Divider sx={{ my: 3 }} />

                    {/* Seção de Resumo do Cálculo */}
                    <Box>
                        <Typography variant="h6" gutterBottom component="div" marginBottom={1}>
                            <Summarize sx={{ verticalAlign: 'middle', mr: 1 }} />
                            Resumo do Cálculo
                        </Typography>
                        <Box className="calculation-formula">
                            <Box className="formula-text">
                                Base de Cálculo ({useCurrency(props.credito?.baseCalculo)})
                                × Alíquota ({usePercentage(props.credito?.aliquota)}) = <strong>{useCurrency(props.credito?.valorIssqn)}</strong>
                            </Box>
                        </Box>
                    </Box>
                    <Box sx={{ textAlign: 'right', marginTop: 2 }}>
                        <Button variant="contained" color='primary' onClick={onBack}>Voltar</Button>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
};

export default CreditDetail;
